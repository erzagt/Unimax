import { getAuth } from "@/lib/auth";
import { profileNames } from "@/lib/cabinet/admin-queries";
import { visibleStudentIds } from "@/lib/cabinet/groups";
import { formatDateOnly } from "@/lib/cabinet/shared";
import { loadErrorLog } from "@/lib/sat/error-log";
import { ERROR_TYPE_LABELS, mid, rangeText, SKILL_EN, SOURCE_LABELS } from "@/lib/sat/error-log-shared";
import { DOMAIN_LABELS } from "@/lib/sat/types";
import { buildXlsx } from "@/lib/xlsx";

/** Журнал ошибок ученика в Excel: листы «Error Log» и «Пробники» — как в журнале наставника. */
export async function GET(_req: Request, ctx: RouteContext<"/admin/school/errors/[studentId]/export">) {
  const { studentId } = await ctx.params;
  const auth = await getAuth("teacher");
  if (auth.status !== "ok" || !auth.tracks.includes("sat")) return new Response("Нет доступа", { status: 403 });
  if (!/^[0-9a-f-]{36}$/i.test(studentId) || !(await visibleStudentIds(auth)).includes(studentId)) {
    return new Response("Не найдено", { status: 404 });
  }
  const [names, log] = await Promise.all([profileNames([studentId]), loadErrorLog(studentId, { forStudent: false })]);
  const name = names.get(studentId) ?? "Ученик";
  const day = (iso: string) => formatDateOnly(iso.slice(0, 10));

  const errors = [
    ["№", "Дата", "Источник", "Раздел", "Направление (Domain)", "Тема (Skill)", "№ вопроса", "Мой ответ → Верный", "Тип ошибки", "Ошибка (своими словами)", "Правило"],
    // По порядку: старые сверху, внутри теста — по номерам вопросов (сортировка устойчивая)
    ...[...log.entries].sort((a, b) => a.date.localeCompare(b.date)).map((e, i) => [
      i + 1,
      day(e.date),
      `${SOURCE_LABELS[e.source]}: ${e.sourceTitle}`,
      e.section === "rw" ? "RW" : "Math",
      DOMAIN_LABELS[e.domain],
      SKILL_EN[e.skill],
      e.where,
      `${e.chosen ?? "пропуск"} → ${e.answer}`,
      e.note?.error_type ? ERROR_TYPE_LABELS[e.note.error_type] : null,
      e.note?.note ?? null,
      e.note?.rule ?? null,
    ]),
  ];
  const tests = [
    ["№", "Дата", "Название теста", "RW балл", "Math балл", "Общий балл", "Прирост", "Целевой балл", "До цели", "Главный вывод после пробника"],
    ...[...log.tests].reverse().map((t, i) => [
      i + 1,
      day(t.date),
      t.title,
      t.rw ? rangeText(t.rw) : null,
      t.math ? rangeText(t.math) : null,
      t.mode === "full" ? rangeText(t.total) : null,
      t.growth,
      log.goal,
      log.goal && t.mode === "full" ? log.goal - mid(t.total) : null,
      t.conclusion,
    ]),
  ];
  const losses = [
    ["Тема (Skill)", "Направление (Domain)", "Раздел", "Ответов", "Ошибок", "Точность, %"],
    ...log.losses.map((l) => [
      SKILL_EN[l.skill],
      DOMAIN_LABELS[l.domain],
      l.section === "rw" ? "RW" : "Math",
      l.total,
      l.wrong,
      Math.round(((l.total - l.wrong) / l.total) * 100),
    ]),
  ];

  const file = buildXlsx([
    { name: "Error Log", rows: errors, widths: [5, 12, 30, 7, 30, 32, 14, 18, 20, 45, 45] },
    { name: "Пробники", rows: tests, widths: [5, 12, 30, 11, 11, 12, 10, 13, 10, 55] },
    { name: "Темы", rows: losses, widths: [36, 34, 8, 10, 10, 12] },
  ]);
  const filename = `error-log-${name.replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || "student"}.xlsx`;
  return new Response(file.buffer as ArrayBuffer, {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="error-log.xlsx"; filename*=UTF-8''${encodeURIComponent(filename)}`,
      "Cache-Control": "private, no-store",
    },
  });
}
