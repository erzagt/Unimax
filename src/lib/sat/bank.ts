import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  BANK_QUESTION_COLUMNS,
  imageUrl,
  MOCK_COLUMNS,
  mockModes,
  type BankQuestion,
  type Mock,
  type MockOption,
} from "./bank-shared";
import { parseNumeric } from "./score";
import type { Letter, Mode, PublicQuestion, PublicSection, Question, SectionId } from "./types";
import { MODE_SECTIONS, SECTION_TITLES } from "./types";

/** Вопрос из банка → формат теста (тот же, что у мини-пробника). */
export function toQuestion(r: BankQuestion): Question {
  const choices = r.choices && r.choices.length === 4 ? (r.choices as [string, string, string, string]) : undefined;
  return {
    id: r.id,
    section: r.section,
    domain: r.domain,
    skill: r.skill,
    difficulty: r.difficulty,
    passages: r.passage.trim() ? [{ text: r.passage }] : [],
    figure:
      r.image_path && r.image_width && r.image_height
        ? {
            kind: "image",
            src: imageUrl(r.image_path),
            width: r.image_width,
            height: r.image_height,
            alt: r.image_alt || "Рисунок к заданию",
          }
        : undefined,
    prompt: r.prompt,
    choices,
    answer: choices ? (r.answer as Letter) : r.answer,
    value: choices ? undefined : (parseNumeric(r.answer) ?? undefined),
    explanation: r.explanation || "Разбор к этому вопросу не добавлен.",
  };
}

/** Вопрос без ответа и разбора — для браузера. */
export function toPublic(q: Question): PublicQuestion {
  return {
    id: q.id,
    section: q.section,
    domain: q.domain,
    skill: q.skill,
    difficulty: q.difficulty,
    passages: q.passages,
    figure: q.figure,
    prompt: q.prompt,
    choices: q.choices,
  };
}

export type LoadedMock = {
  mock: Mock;
  /** Разделы выбранного режима с полными вопросами (только сервер). */
  sections: { id: SectionId; minutes: number; questions: Question[] }[];
};

/** Пробник и его вопросы (service role: ответы читает только сервер). */
export async function loadMock(mockId: string, mode: Mode): Promise<LoadedMock | null> {
  const db = createAdminClient();
  const [{ data: mock }, { data: rows }] = await Promise.all([
    db.from("mocks").select(MOCK_COLUMNS).eq("id", mockId).maybeSingle<Mock>(),
    db
      .from("mock_questions")
      .select(BANK_QUESTION_COLUMNS)
      .eq("mock_id", mockId)
      .order("position")
      .order("created_at"),
  ]);
  if (!mock) return null;
  const questions = ((rows ?? []) as BankQuestion[]).map(toQuestion);
  const sections = MODE_SECTIONS[mode].map((id) => ({
    id,
    minutes: id === "rw" ? mock.rw_minutes : mock.math_minutes,
    questions: questions.filter((q) => q.section === id),
  }));
  return { mock, sections };
}

export function publicMockSections(loaded: LoadedMock): PublicSection[] {
  return loaded.sections.map((s) => ({
    id: s.id,
    title: SECTION_TITLES[s.id],
    minutes: s.minutes,
    questions: s.questions.map(toPublic),
  }));
}

/** Число вопросов по разделам для списка пробников. */
export async function mockCounts(ids: string[]): Promise<Map<string, Record<SectionId, number>>> {
  const out = new Map<string, Record<SectionId, number>>();
  if (ids.length === 0) return out;
  const { data } = await createAdminClient().from("mock_questions").select("mock_id, section").in("mock_id", ids);
  for (const id of ids) out.set(id, { rw: 0, math: 0 });
  for (const r of (data ?? []) as { mock_id: string; section: SectionId }[]) {
    const c = out.get(r.mock_id);
    if (c) c[r.section] += 1;
  }
  return out;
}

/** Опубликованные пробники с доступными режимами — для формы домашки. */
export async function publishedMocks(): Promise<MockOption[]> {
  const { data } = await createAdminClient()
    .from("mocks")
    .select("id, title")
    .eq("status", "published")
    .order("created_at", { ascending: false });
  const mocks = (data ?? []) as { id: string; title: string }[];
  const counts = await mockCounts(mocks.map((m) => m.id));
  return mocks
    .map((m) => ({ ...m, modes: mockModes(counts.get(m.id) ?? { rw: 0, math: 0 }) }))
    .filter((m) => m.modes.length > 0);
}
