import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  BANK_QUESTION_COLUMNS,
  emptyCounts,
  imageUrl,
  MOCK_COLUMNS,
  mockModes,
  thresholdOf,
  type BankQuestion,
  type Mock,
  type MockCounts,
  type MockOption,
  type ModuleId,
} from "./bank-shared";
import { isCorrect, type GradeSection } from "./grade";
import { passageParts } from "./passage";
import { parseNumeric, type Answers } from "./score";
import type { Letter, Mode, PublicQuestion, PublicSection, Question, Route, SectionId } from "./types";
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
    ...passageParts(r.passage),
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
    notes: q.notes,
    table: q.table,
    figure: q.figure,
    prompt: q.prompt,
    choices: q.choices,
  };
}

export type LoadedSection = {
  id: SectionId;
  /** Минуты на модуль. */
  minutes: number;
  /** Модуль 1 (у обычного раздела — единственный). */
  questions: Question[];
  easy: Question[];
  hard: Question[];
  /** Есть оба варианта модуля 2. */
  adaptive: boolean;
  /** Сколько верных в модуле 1 нужно для сложного модуля 2. */
  threshold: number;
};

export type LoadedMock = {
  mock: Mock;
  /** Разделы выбранного режима с полными вопросами (только сервер). */
  sections: LoadedSection[];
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
  const all = (rows ?? []) as BankQuestion[];
  const pick = (id: SectionId, m: ModuleId) => all.filter((r) => r.section === id && (r.module ?? "m1") === m).map(toQuestion);
  const sections = MODE_SECTIONS[mode].map((id) => {
    const easy = pick(id, "easy");
    const hard = pick(id, "hard");
    return {
      id,
      minutes: id === "rw" ? mock.rw_minutes : mock.math_minutes,
      questions: pick(id, "m1"),
      easy,
      hard,
      adaptive: easy.length > 0 && hard.length > 0,
      threshold: thresholdOf(mock, id),
    };
  });
  return { mock, sections };
}

/** Число вопросов по разделам и модулям. */
export function countsOf(loaded: LoadedMock): MockCounts {
  const c = emptyCounts();
  for (const s of loaded.sections) c[s.id] = { m1: s.questions.length, easy: s.easy.length, hard: s.hard.length };
  return c;
}

/** Какой модуль 2 положен по ответам модуля 1. */
export function routeOf(section: LoadedSection, answers: Answers): Route {
  const correct = section.questions.filter((q) => isCorrect(q, answers[q.id] ?? null)).length;
  return correct >= section.threshold ? "hard" : "easy";
}

/**
 * Разделы для проверки: у адаптивного — модуль 1 и модуль 2 по маршруту.
 * Маршрут берётся из сохранённой попытки (routes), иначе считается по ответам модуля 1.
 */
export function gradeSections(
  sections: LoadedSection[],
  answers: Answers,
  routes: Partial<Record<SectionId, Route>> = {},
): GradeSection[] {
  return sections.map((s) => {
    if (!s.adaptive) return { id: s.id, questions: s.questions };
    const route = routes[s.id] ?? routeOf(s, answers);
    return {
      id: s.id,
      questions: [...s.questions, ...(route === "hard" ? s.hard : s.easy)],
      adaptive: { route, m1Count: s.questions.length },
    };
  });
}

/** Разделы для старта теста: вопросы модуля 1; модуль 2 сервер выдаст после него. */
export function publicMockSections(loaded: LoadedMock): PublicSection[] {
  return loaded.sections.map((s) => ({
    id: s.id,
    title: SECTION_TITLES[s.id],
    minutes: s.minutes,
    questions: s.questions.map(toPublic),
    ...(s.adaptive ? { module2: s.easy.length } : {}),
  }));
}

/** Разделы для разбора попытки: модуль 1 и доставшийся модуль 2. */
export function publicAttemptSections(graded: GradeSection[], minutes: (id: SectionId) => number): PublicSection[] {
  return graded.map((s) => ({
    id: s.id,
    title: SECTION_TITLES[s.id],
    minutes: minutes(s.id),
    questions: s.questions.map(toPublic),
    ...(s.adaptive ? { module2: s.questions.length - s.adaptive.m1Count } : {}),
  }));
}

/** Число вопросов по разделам и модулям для списка пробников. */
export async function mockCounts(ids: string[]): Promise<Map<string, MockCounts>> {
  const out = new Map<string, MockCounts>();
  if (ids.length === 0) return out;
  const { data } = await createAdminClient().from("mock_questions").select("mock_id, section, module").in("mock_id", ids);
  for (const id of ids) out.set(id, emptyCounts());
  for (const r of (data ?? []) as { mock_id: string; section: SectionId; module: ModuleId | null }[]) {
    const c = out.get(r.mock_id);
    if (c) c[r.section][r.module ?? "m1"] += 1;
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
    .map((m) => ({ ...m, modes: mockModes(counts.get(m.id) ?? emptyCounts()) }))
    .filter((m) => m.modes.length > 0);
}
