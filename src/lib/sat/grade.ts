import "server-only";
import type { Answers, DomainStat, ReviewItem, SectionSummary, SkillStat, Summary } from "./score";
import { estimateAdaptiveRange, estimateRange, parseNumeric } from "./score";
import type { Domain, Mode, Question, Route, SectionId, Skill } from "./types";

export type Graded = Summary & { skills: SkillStat[]; review: ReviewItem[] };

/** Верен ли ответ. Для вписываемых — численное сравнение с допуском на округление. */
export function isCorrect(q: Question, chosen: string | null): boolean {
  if (chosen == null) return false;
  if (q.choices) return chosen === q.answer;
  if (q.value == null) return false;
  const n = parseNumeric(chosen);
  if (n == null) return false;
  if (Math.abs(n - q.value) < 1e-9) return true;
  // Десятичное приближение дроби: минимум 3 знака после точки (как требует SAT)
  const decimals = chosen.split(/[.,]/)[1]?.length ?? 0;
  return decimals >= 3 && Math.abs(n - q.value) < 1e-3;
}

/** Раздел для проверки. У адаптивного — вопросы модуля 1, затем доставшегося модуля 2. */
export type GradeSection = {
  id: SectionId;
  questions: Question[];
  adaptive?: { route: Route; m1Count: number };
};

/** Проверяет ответы по разделам на сервере. Лишние ключи игнорируются. */
export function grade(mode: Mode, sections: GradeSection[], answers: Answers): Graded {
  const skills = new Map<Skill, SkillStat>();
  const review: ReviewItem[] = [];
  const summaries: SectionSummary[] = [];

  for (const section of sections) {
    const domains = new Map<Domain, DomainStat>();
    let correct = 0;
    let m1Correct = 0;
    const m1Count = section.adaptive?.m1Count ?? section.questions.length;
    for (const [i, q] of section.questions.entries()) {
      const chosen = answers[q.id] ?? null;
      const ok = isCorrect(q, chosen);
      if (ok) correct += 1;
      if (ok && i < m1Count) m1Correct += 1;

      const d = domains.get(q.domain) ?? { domain: q.domain, correct: 0, total: 0 };
      d.total += 1;
      if (ok) d.correct += 1;
      domains.set(q.domain, d);

      const s = skills.get(q.skill) ?? { skill: q.skill, correct: 0, total: 0 };
      s.total += 1;
      if (ok) s.correct += 1;
      skills.set(q.skill, s);

      review.push({ id: q.id, chosen, correct: ok, answer: q.answer, explanation: q.explanation });
    }
    const total = section.questions.length;
    summaries.push({
      section: section.id,
      correct,
      total,
      range: section.adaptive
        ? estimateAdaptiveRange(
            { correct: m1Correct, total: m1Count },
            { correct: correct - m1Correct, total: total - m1Count },
            section.adaptive.route,
          )
        : estimateRange(correct, total),
      domains: [...domains.values()],
      ...(section.adaptive ? { route: section.adaptive.route } : {}),
    });
  }

  return {
    mode,
    sections: summaries,
    range: {
      low: summaries.reduce((a, s) => a + s.range.low, 0),
      high: summaries.reduce((a, s) => a + s.range.high, 0),
    },
    correct: summaries.reduce((a, s) => a + s.correct, 0),
    total: summaries.reduce((a, s) => a + s.total, 0),
    skills: [...skills.values()],
    review,
  };
}
