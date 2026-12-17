import type { LogFilter } from "@/components/sat/ErrorLogView";
import type { ErrorSource } from "./error-log-shared";
import { SKILL_LABELS, type Skill } from "./types";

const SOURCES: ErrorSource[] = ["mock", "mini", "course", "practice"];
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

/** Фильтр журнала из адреса: ?section=rw|math&source=…&skill=…&todo=1 */
export function parseLogFilter(q: Record<string, string | string[] | undefined>): LogFilter {
  const section = first(q.section);
  const source = first(q.source);
  const skill = first(q.skill);
  return {
    section: section === "rw" || section === "math" ? section : undefined,
    source: SOURCES.includes(source as ErrorSource) ? (source as ErrorSource) : undefined,
    skill: skill && skill in SKILL_LABELS ? (skill as Skill) : undefined,
    todo: first(q.todo) === "1",
  };
}
