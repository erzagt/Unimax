import "server-only";
import type { Answers, DomainStat, ReviewItem, SkillStat, Summary } from "./score";
import { estimateRange } from "./score";
import type { Domain, Question, Skill } from "./types";

export type Graded = Summary & { skills: SkillStat[]; review: ReviewItem[] };

/** Проверяет ответы на сервере. Лишние ключи и неизвестные буквы игнорируются. */
export function grade(questions: Question[], answers: Answers): Graded {
  const domains = new Map<Domain, DomainStat>();
  const skills = new Map<Skill, SkillStat>();
  const review: ReviewItem[] = [];
  let correct = 0;

  for (const q of questions) {
    const chosen = answers[q.id] ?? null;
    const ok = chosen === q.answer;
    if (ok) correct += 1;

    const d = domains.get(q.domain) ?? { domain: q.domain, correct: 0, total: 0 };
    d.total += 1;
    if (ok) d.correct += 1;
    domains.set(q.domain, d);

    const s = skills.get(q.skill) ?? { skill: q.skill, correct: 0, total: 0 };
    s.total += 1;
    if (ok) s.correct += 1;
    skills.set(q.skill, s);

    review.push({ id: q.id, chosen, answer: q.answer, explanation: q.explanation });
  }

  return {
    correct,
    total: questions.length,
    range: estimateRange(correct, questions.length),
    domains: [...domains.values()],
    skills: [...skills.values()],
    review,
  };
}
