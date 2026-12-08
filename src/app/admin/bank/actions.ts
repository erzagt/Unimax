"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { fieldErrorsOf, type ActionState } from "@/lib/action-state";
import { audit } from "@/lib/admin/audit";
import { getAuth } from "@/lib/auth";
import { publishProblem, SECTION_LIMITS } from "@/lib/sat/bank-shared";
import type { SectionId } from "@/lib/sat/types";
import { idSchema } from "@/lib/validation/cabinet";
import {
  importItemToForm,
  importSchema,
  mockFlagSchema,
  mockSchema,
  questionMoveSchema,
  questionSchema,
} from "@/lib/validation/bank";

const NO_ACCESS: ActionState = { status: "error", message: "Нет доступа" };
const FAILED: ActionState = { status: "error", message: "Не удалось сохранить" };
const PUBLISHED_LOCKED: ActionState = {
  status: "error",
  message: "Пробник опубликован: чтобы добавлять, удалять или переставлять вопросы, сначала снимите его с публикации.",
};

/** Банк вопросов — только админ. */
async function requireAdmin() {
  const auth = await getAuth("admin");
  return auth.status === "ok" ? auth : null;
}

type Auth = NonNullable<Awaited<ReturnType<typeof requireAdmin>>>;

async function mockInfo(auth: Auth, id: string) {
  const { data } = await auth.supabase.from("mocks").select("id, title, status").eq("id", id).maybeSingle<{
    id: string;
    title: string;
    status: "draft" | "published";
  }>();
  return data;
}

async function counts(auth: Auth, mockId: string): Promise<Record<SectionId, number>> {
  const { data } = await auth.supabase.from("mock_questions").select("section").eq("mock_id", mockId);
  const out = { rw: 0, math: 0 };
  for (const r of (data ?? []) as { section: SectionId }[]) out[r.section] += 1;
  return out;
}

// ---------------------------------------------------------------------------
// Пробники
// ---------------------------------------------------------------------------

export async function saveMock(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const auth = await requireAdmin();
  if (!auth) return NO_ACCESS;
  const parsed = mockSchema.safeParse({
    id: fd.get("id") ?? "",
    title: fd.get("title") ?? "",
    description: fd.get("description") ?? "",
    rwMinutes: fd.get("rwMinutes"),
    mathMinutes: fd.get("mathMinutes"),
  });
  if (!parsed.success) return { status: "error", message: "Проверьте поля", fieldErrors: fieldErrorsOf(parsed.error.issues) };
  const v = parsed.data;
  const row = { title: v.title, description: v.description, rw_minutes: v.rwMinutes, math_minutes: v.mathMinutes };

  const res = v.id
    ? await auth.supabase.from("mocks").update(row).eq("id", v.id).select("id").single()
    : await auth.supabase.from("mocks").insert({ ...row, created_by: auth.user.id }).select("id").single();
  if (res.error || !res.data) {
    console.error("[bank] пробник:", res.error?.message);
    return FAILED;
  }
  await audit(auth.user, "mock_save", { type: "mock", id: res.data.id, label: v.title });
  if (!v.id) redirect(`/admin/bank/${res.data.id}`);
  refresh();
  return { status: "ok", message: "Сохранено" };
}

export async function deleteMock(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const auth = await requireAdmin();
  if (!auth) return NO_ACCESS;
  const parsed = idSchema.safeParse({ id: fd.get("id") });
  if (!parsed.success) return FAILED;
  const mock = await mockInfo(auth, parsed.data.id);
  if (!mock) return { status: "error", message: "Пробник не найден" };
  const { error } = await auth.supabase.from("mocks").delete().eq("id", mock.id);
  if (error) return { status: "error", message: "Не удалось удалить" };
  await audit(auth.user, "mock_delete", { type: "mock", id: mock.id, label: mock.title });
  redirect("/admin/bank");
}

/** Опубликовать / снять с публикации. Публикуется только заполненный пробник. */
export async function setMockPublished(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const auth = await requireAdmin();
  if (!auth) return NO_ACCESS;
  const parsed = mockFlagSchema.safeParse({ id: fd.get("id"), value: fd.get("value") });
  if (!parsed.success) return FAILED;
  const { id, value } = parsed.data;
  const mock = await mockInfo(auth, id);
  if (!mock) return { status: "error", message: "Пробник не найден" };

  if (value) {
    const problem = publishProblem(await counts(auth, id));
    if (problem) return { status: "error", message: problem };
  }
  const { error } = await auth.supabase
    .from("mocks")
    .update(value ? { status: "published" } : { status: "draft", practice: false })
    .eq("id", id);
  if (error) return FAILED;
  await audit(auth.user, "mock_publish", { type: "mock", id, label: mock.title }, { published: value });
  refresh();
  return { status: "ok", message: value ? "Опубликован" : "Снят с публикации" };
}

/** Открыть оплатившим ученикам как тренировку (в «Пробниках»). */
export async function setMockPractice(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const auth = await requireAdmin();
  if (!auth) return NO_ACCESS;
  const parsed = mockFlagSchema.safeParse({ id: fd.get("id"), value: fd.get("value") });
  if (!parsed.success) return FAILED;
  const { id, value } = parsed.data;
  const mock = await mockInfo(auth, id);
  if (!mock) return { status: "error", message: "Пробник не найден" };
  if (value && mock.status !== "published") return { status: "error", message: "Сначала опубликуйте пробник" };
  const { error } = await auth.supabase.from("mocks").update({ practice: value }).eq("id", id);
  if (error) return FAILED;
  await audit(auth.user, "mock_practice", { type: "mock", id, label: mock.title }, { practice: value });
  refresh();
  return { status: "ok", message: value ? "Открыт для тренировки" : "Закрыт для тренировки" };
}

// ---------------------------------------------------------------------------
// Вопросы
// ---------------------------------------------------------------------------

export async function saveQuestion(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const auth = await requireAdmin();
  if (!auth) return NO_ACCESS;
  const parsed = questionSchema.safeParse({
    id: fd.get("id") ?? "",
    mockId: fd.get("mockId"),
    section: fd.get("section"),
    domain: fd.get("domain") ?? "",
    skill: fd.get("skill") ?? "",
    difficulty: fd.get("difficulty"),
    passage: fd.get("passage") ?? "",
    prompt: fd.get("prompt") ?? "",
    kind: fd.get("kind") ?? "mcq",
    choiceA: fd.get("choiceA") ?? "",
    choiceB: fd.get("choiceB") ?? "",
    choiceC: fd.get("choiceC") ?? "",
    choiceD: fd.get("choiceD") ?? "",
    letter: fd.get("letter") ?? "",
    spr: fd.get("spr") ?? "",
    explanation: fd.get("explanation") ?? "",
    imagePath: fd.get("imagePath") ?? "",
    imageAlt: fd.get("imageAlt") ?? "",
    imageWidth: fd.get("imageWidth") ?? "",
    imageHeight: fd.get("imageHeight") ?? "",
  });
  if (!parsed.success) return { status: "error", message: "Проверьте поля", fieldErrors: fieldErrorsOf(parsed.error.issues) };
  const v = parsed.data;

  const mock = await mockInfo(auth, v.mockId);
  if (!mock) return { status: "error", message: "Пробник не найден" };
  if (v.imagePath && !v.imagePath.startsWith(`mocks/${v.mockId}/`)) {
    return { status: "error", message: "Проверьте поля", fieldErrors: { imagePath: "Загрузите картинку заново" } };
  }

  const mcq = v.kind === "mcq";
  const row = {
    section: v.section,
    domain: v.domain,
    skill: v.skill,
    difficulty: v.difficulty,
    passage: v.passage,
    prompt: v.prompt,
    choices: mcq ? [v.choiceA, v.choiceB, v.choiceC, v.choiceD] : null,
    answer: mcq ? v.letter : v.spr,
    explanation: v.explanation,
    image_path: v.imagePath || null,
    image_alt: v.imagePath ? v.imageAlt || null : null,
    image_width: v.imagePath ? v.imageWidth : null,
    image_height: v.imagePath ? v.imageHeight : null,
  };

  if (v.id) {
    const { data: before } = await auth.supabase
      .from("mock_questions")
      .select("section")
      .eq("id", v.id)
      .eq("mock_id", v.mockId)
      .maybeSingle<{ section: SectionId }>();
    if (!before) return { status: "error", message: "Вопрос не найден" };
    if (before.section !== v.section) return { status: "error", message: "Раздел вопроса менять нельзя" };
    const { error } = await auth.supabase.from("mock_questions").update(row).eq("id", v.id);
    if (error) {
      console.error("[bank] вопрос:", error.message);
      return FAILED;
    }
    await audit(auth.user, "mock_question_save", { type: "mock", id: v.mockId, label: mock.title }, { question: v.id });
    refresh();
    return { status: "ok", message: "Сохранено" };
  }

  if (mock.status === "published") return PUBLISHED_LOCKED;
  const { data: last } = await auth.supabase
    .from("mock_questions")
    .select("position")
    .eq("mock_id", v.mockId)
    .eq("section", v.section)
    .order("position", { ascending: false })
    .limit(SECTION_LIMITS[v.section]);
  const taken = (last ?? []) as { position: number }[];
  if (taken.length >= SECTION_LIMITS[v.section]) {
    return { status: "error", message: `В разделе уже ${SECTION_LIMITS[v.section]} вопросов — это максимум.` };
  }
  const position = (taken[0]?.position ?? 0) + 1;
  const { data, error } = await auth.supabase
    .from("mock_questions")
    .insert({ ...row, mock_id: v.mockId, position })
    .select("id")
    .single();
  if (error || !data) {
    console.error("[bank] вопрос:", error?.message);
    return FAILED;
  }
  await audit(auth.user, "mock_question_save", { type: "mock", id: v.mockId, label: mock.title }, { question: data.id });
  // «Сохранить и добавить ещё» — сразу пустая форма следующего вопроса
  if (fd.get("next") === "1" && taken.length + 1 < SECTION_LIMITS[v.section]) {
    redirect(`/admin/bank/${v.mockId}/q/new?section=${v.section}`);
  }
  redirect(`/admin/bank/${v.mockId}#${v.section}`);
}

/**
 * Импорт списком: вопросы разобраны в браузере (parseImport), здесь каждый
 * заново проверяется той же схемой, что и форма вопроса, и все пишутся разом.
 */
export async function importQuestions(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const auth = await requireAdmin();
  if (!auth) return NO_ACCESS;
  let items: unknown;
  try {
    items = JSON.parse(String(fd.get("items") ?? ""));
  } catch {
    return { status: "error", message: "Не удалось прочитать вопросы — вставьте текст заново" };
  }
  const parsed = importSchema.safeParse({ mockId: fd.get("mockId"), section: fd.get("section"), items });
  if (!parsed.success) return { status: "error", message: parsed.error.issues[0]?.message ?? "Проверьте вопросы" };
  const { mockId, section } = parsed.data;

  const rows = [];
  for (const [i, item] of parsed.data.items.entries()) {
    const q = questionSchema.safeParse(importItemToForm(item, mockId, section));
    if (!q.success) {
      return { status: "error", message: `Вопрос ${i + 1}: ${q.error.issues[0]?.message ?? "ошибка в полях"}` };
    }
    const v = q.data;
    const mcq = v.kind === "mcq";
    rows.push({
      mock_id: mockId,
      section,
      domain: v.domain,
      skill: v.skill,
      difficulty: v.difficulty,
      passage: v.passage,
      prompt: v.prompt,
      choices: mcq ? [v.choiceA, v.choiceB, v.choiceC, v.choiceD] : null,
      answer: mcq ? v.letter : v.spr,
      explanation: v.explanation,
    });
  }

  const mock = await mockInfo(auth, mockId);
  if (!mock) return { status: "error", message: "Пробник не найден" };
  if (mock.status === "published") return PUBLISHED_LOCKED;

  const { data: existing } = await auth.supabase
    .from("mock_questions")
    .select("position")
    .eq("mock_id", mockId)
    .eq("section", section);
  const taken = (existing ?? []) as { position: number }[];
  const free = SECTION_LIMITS[section] - taken.length;
  if (rows.length > free) {
    return {
      status: "error",
      message: free > 0 ? `В разделе осталось мест: ${free}, а вопросов ${rows.length}.` : "Раздел уже заполнен.",
    };
  }
  const start = taken.reduce((max, r) => Math.max(max, r.position), 0);
  const { error } = await auth.supabase.from("mock_questions").insert(rows.map((r, i) => ({ ...r, position: start + i + 1 })));
  if (error) {
    console.error("[bank] импорт:", error.message);
    return FAILED;
  }
  await audit(auth.user, "mock_question_import", { type: "mock", id: mockId, label: mock.title }, { section, count: rows.length });
  redirect(`/admin/bank/${mockId}#${section}`);
}

export async function deleteQuestion(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const auth = await requireAdmin();
  if (!auth) return NO_ACCESS;
  const parsed = idSchema.safeParse({ id: fd.get("id") });
  if (!parsed.success) return FAILED;
  const { data: q } = await auth.supabase
    .from("mock_questions")
    .select("id, mock_id, section")
    .eq("id", parsed.data.id)
    .maybeSingle<{ id: string; mock_id: string; section: SectionId }>();
  if (!q) return { status: "error", message: "Вопрос не найден" };
  const mock = await mockInfo(auth, q.mock_id);
  if (!mock) return { status: "error", message: "Пробник не найден" };
  if (mock.status === "published") return PUBLISHED_LOCKED;
  const { error } = await auth.supabase.from("mock_questions").delete().eq("id", q.id);
  if (error) return { status: "error", message: "Не удалось удалить" };
  await audit(auth.user, "mock_question_delete", { type: "mock", id: mock.id, label: mock.title }, { question: q.id });
  redirect(`/admin/bank/${mock.id}#${q.section}`);
}

/** Поменять вопрос местами с соседним. */
export async function moveQuestion(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const auth = await requireAdmin();
  if (!auth) return NO_ACCESS;
  const parsed = questionMoveSchema.safeParse({ id: fd.get("id"), dir: fd.get("dir") });
  if (!parsed.success) return FAILED;
  const { data: q } = await auth.supabase
    .from("mock_questions")
    .select("id, mock_id, section")
    .eq("id", parsed.data.id)
    .maybeSingle<{ id: string; mock_id: string; section: SectionId }>();
  if (!q) return FAILED;
  const mock = await mockInfo(auth, q.mock_id);
  if (!mock) return FAILED;
  if (mock.status === "published") return PUBLISHED_LOCKED;

  const { data } = await auth.supabase
    .from("mock_questions")
    .select("id")
    .eq("mock_id", q.mock_id)
    .eq("section", q.section)
    .order("position")
    .order("created_at");
  const ids = ((data ?? []) as { id: string }[]).map((r) => r.id);
  const i = ids.indexOf(q.id);
  const j = parsed.data.dir === "up" ? i - 1 : i + 1;
  if (i < 0 || j < 0 || j >= ids.length) return { status: "ok" };
  [ids[i], ids[j]] = [ids[j], ids[i]];
  // Перенумеровываем раздел целиком: позиции 1..N без дыр
  const results = await Promise.all(
    ids.map((id, k) => auth.supabase.from("mock_questions").update({ position: k + 1 }).eq("id", id)),
  );
  if (results.some((r) => r.error)) return FAILED;
  refresh();
  return { status: "ok" };
}
