"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { AlertCircle, Check, ClipboardPaste, Loader2 } from "lucide-react";
import { Badge, Button, Card, Select, Textarea } from "@/components/ui";
import { ActionStatus } from "@/components/admin/ActionForm";
import { useFormAction } from "@/components/cabinet/useFormAction";
import { QuestionPanel, Stimulus, hasStimulus } from "@/components/sat/QuestionView";
import { importQuestions } from "@/app/admin/bank/actions";
import {
  DIFFICULTY_LABELS,
  DOMAIN_SKILLS,
  MODULE_LABELS,
  MODULES,
  SECTION_DOMAINS,
  SECTION_LIMITS,
  type Difficulty,
  type ModuleId,
} from "@/lib/sat/bank-shared";
import { IMPORT_EXAMPLE, parseImport, type ImportDraft, type ImportItem } from "@/lib/sat/bank-import";
import {
  DOMAIN_LABELS,
  LETTERS,
  SECTION_TITLES,
  SKILL_LABELS,
  type Domain,
  type PublicQuestion,
  type SectionId,
  type Skill,
} from "@/lib/sat/types";

const SECTIONS: SectionId[] = ["rw", "math"];
import { passageParts } from "@/lib/sat/passage";
import { cn } from "@/lib/utils";

type Meta = { domain: Domain; skill: Skill; difficulty: Difficulty; module: ModuleId };

const FORMAT_HELP: [string, string][] = [
  ["# READING AND WRITING   # MATH", "метки разделов: можно вставить весь пробник сразу"],
  ["=== BASELINE ===  === EASY ===  === HARD ===", "метки модулей: модуль 1 и лёгкий/сложный модуль 2; нумерация в каждом своя"],
  ["• заметка", "заметки ученика (Rhetorical Synthesis) — каждая с новой строки"],
  ["Table: … и строки | a | b |", "таблица: первая строка — заголовки; под ней можно «Note: …»"],
  ["1.  или  Question 1", "начало вопроса (или разделитель ---)"],
  ["текст, пустая строка, вопрос", "последний абзац перед вариантами — вопрос, всё выше — текст (passage)"],
  ["A) … B) … C) … D) …", "варианты: каждый с новой строки или все в одну; подходят A) A. (A)"],
  ["Answer: B", "правильный ответ; для Math без вариантов — число: Answer: 3/4"],
  ["Explanation: …", "разбор (необязательно, можно несколько строк)"],
  ["Skill: words / Difficulty: hard", "навык и сложность (необязательно — иначе берутся значения ниже)"],
  ["Answer Key: 1 B 2 D …", "ключ ответов в конце вместо строк Answer"],
];

/** Текст без разметки — для короткого превью. */
function plain(text: string) {
  return text
    .replace(/<frac>(.*?)\|(.*?)<\/frac>/g, "$1/$2")
    .replace(/<\/?(u|i|sup)>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function QuestionImport({
  mockId,
  section,
  taken,
  initialModule,
}: {
  mockId: string;
  section: SectionId;
  /** Сколько вопросов уже в каждом модуле каждого раздела. */
  taken: Record<SectionId, Record<ModuleId, number>>;
  initialModule: ModuleId;
}) {
  const { state, pending, form } = useFormAction(importQuestions);
  const firstDomain = SECTION_DOMAINS[section][0];

  const [text, setText] = useState("");
  const [defaults, setDefaults] = useState<Meta>({
    domain: firstDomain,
    skill: DOMAIN_SKILLS[firstDomain][0],
    difficulty: "medium",
    module: initialModule,
  });
  const [overrides, setOverrides] = useState<Record<number, Partial<Meta>>>({});
  const deferred = useDeferredValue(text);
  const parsed = useMemo(() => parseImport(deferred, section), [deferred, section]);

  /** Тема/навык/сложность: ручной выбор → из текста → значения по умолчанию. */
  function metaOf(d: ImportDraft, i: number): Meta {
    const o = overrides[i] ?? {};
    // Значения по умолчанию заданы для раздела страницы; у вопроса другого раздела — его первая тема
    const own = SECTION_DOMAINS[d.section];
    const baseDomain = own.includes(defaults.domain) ? defaults.domain : own[0];
    const domain = o.domain ?? d.domain ?? baseDomain;
    const fromText = d.skill && DOMAIN_SKILLS[domain].includes(d.skill) ? d.skill : null;
    const fallback = DOMAIN_SKILLS[domain].includes(defaults.skill) ? defaults.skill : DOMAIN_SKILLS[domain][0];
    return {
      domain,
      skill: o.skill ?? fromText ?? fallback,
      difficulty: o.difficulty ?? d.difficulty ?? defaults.difficulty,
      module: o.module ?? d.module ?? defaults.module,
    };
  }

  // Ошибки «тема/навык не найдены» снимаются, когда выбрано вручную
  const drafts = parsed.drafts.map((d, i) => ({
    ...d,
    errors: overrides[i]?.skill || overrides[i]?.domain ? d.errors.filter((e) => !/^(Тема|Навык)/.test(e)) : d.errors,
  }));
  const bad = drafts.filter((d) => d.errors.length > 0).length;
  const items: ImportItem[] = drafts.map((d, i) => ({
    section: d.section,
    passage: d.passage,
    prompt: d.prompt,
    choices: d.choices,
    answer: d.answer,
    explanation: d.explanation,
    ...metaOf(d, i),
  }));
  // Группы по разделам и модулям: сколько вопросов идёт в каждый и хватает ли мест
  const groups = SECTIONS.flatMap((sec) =>
    MODULES.map((m) => ({
      section: sec,
      module: m,
      label: `${SECTION_TITLES[sec]} · ${MODULE_LABELS[m]}`,
      rows: drafts.map((d, i) => ({ d, i })).filter(({ i }) => items[i].section === sec && items[i].module === m),
      free: SECTION_LIMITS[sec] - taken[sec][m],
      taken: taken[sec][m],
    })),
  ).filter((g) => g.rows.length > 0);
  const overflow = groups.filter((g) => g.rows.length > g.free);
  const tooMany = overflow.length > 0;
  const canSubmit = drafts.length > 0 && bad === 0 && !tooMany && !pending;
  const stale = text !== deferred;

  function setMeta(i: number, patch: Partial<Meta>) {
    setOverrides((prev) => ({ ...prev, [i]: { ...prev[i], ...patch } }));
  }

  return (
    <form {...form} className="grid gap-6">
      <input type="hidden" name="mockId" value={mockId} />
      <input type="hidden" name="section" value={section} />
      <input type="hidden" name="items" value={JSON.stringify(items)} />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-start">
        <div className="grid gap-3">
          <Textarea
            name="source"
            id="import-text"
            label="Вопросы текстом или JSON"
            rows={16}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setOverrides({});
            }}
            placeholder={IMPORT_EXAMPLE[section]}
            className="font-mono text-sm leading-relaxed"
            hint="Скопируйте вопросы из документа или PDF и вставьте сюда — ниже сразу появится, как сайт их понял."
          />
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              iconLeft={<ClipboardPaste aria-hidden="true" className="size-4" />}
              onClick={() => {
                setText(IMPORT_EXAMPLE[section]);
                setOverrides({});
              }}
            >
              Вставить пример
            </Button>
            {text && (
              <Button type="button" variant="ghost" size="sm" onClick={() => (setText(""), setOverrides({}))}>
                Очистить
              </Button>
            )}
          </div>
        </div>

        <div className="grid gap-4">
          <details className="rounded-card border border-line/70 bg-surface p-4 text-sm shadow-soft" open>
            <summary className="cursor-pointer font-medium text-ink">Как оформить</summary>
            <dl className="mt-3 grid gap-2.5 text-muted">
              {FORMAT_HELP.map(([code, what]) => (
                <div key={code}>
                  <dt>
                    <code className="rounded bg-canvas px-1.5 py-0.5 text-xs text-ink">{code}</code>
                  </dt>
                  <dd className="mt-0.5 text-xs">{what}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs text-muted">
              JSON: массив объектов с полями <code className="text-ink">passage, prompt, choices, answer, explanation, skill, difficulty</code>.
              Картинки добавляются потом в редакторе вопроса.
            </p>
          </details>

          <fieldset className="grid gap-3 rounded-card border border-line/70 bg-surface p-4 shadow-soft">
            <legend className="px-1 text-sm font-medium text-ink">Если в тексте не указано</legend>
            <Select
              name="defaultModule"
              id="import-module"
              label="Модуль"
              value={defaults.module}
              onChange={(e) => setDefaults({ ...defaults, module: e.target.value as ModuleId })}
              options={MODULES.map((m) => ({
                value: m,
                label: `${MODULE_LABELS[m]} · занято ${taken[section][m]}/${SECTION_LIMITS[section]}`,
              }))}
            />
            <Select
              name="defaultDomain"
              id="import-domain"
              label="Тема"
              value={defaults.domain}
              onChange={(e) => {
                const d = e.target.value as Domain;
                setDefaults({ ...defaults, domain: d, skill: DOMAIN_SKILLS[d][0] });
              }}
              options={SECTION_DOMAINS[section].map((d) => ({ value: d, label: DOMAIN_LABELS[d] }))}
            />
            <Select
              name="defaultSkill"
              id="import-skill"
              label="Навык"
              value={defaults.skill}
              onChange={(e) => setDefaults({ ...defaults, skill: e.target.value as Skill })}
              options={DOMAIN_SKILLS[defaults.domain].map((s) => ({ value: s, label: SKILL_LABELS[s] }))}
            />
            <Select
              name="defaultDifficulty"
              id="import-difficulty"
              label="Сложность"
              value={defaults.difficulty}
              onChange={(e) => setDefaults({ ...defaults, difficulty: e.target.value as Difficulty })}
              options={(Object.keys(DIFFICULTY_LABELS) as Difficulty[]).map((d) => ({ value: d, label: DIFFICULTY_LABELS[d] }))}
            />
          </fieldset>
        </div>
      </div>

      {parsed.notes.map((n) => (
        <p key={n} className="text-sm text-muted">
          {n}
        </p>
      ))}

      {parsed.format !== "empty" && (
        <section aria-labelledby="import-preview" className={cn("grid gap-3 transition-opacity", stale && "opacity-60")}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="import-preview" className="font-serif text-2xl text-ink">
              Найдено вопросов: {drafts.length}
            </h2>
            <p className="text-sm text-muted" aria-live="polite">
              {bad > 0 ? <span className="font-medium text-danger">С ошибками: {bad}</span> : drafts.length > 0 && "Ошибок нет"}
            </p>
          </div>
          {drafts.length === 0 && (
            <Card padding="sm" className="text-sm text-muted">
              Не нашли ни одного вопроса. Пронумеруйте их («1.», «2.») или разделите строкой «---».
            </Card>
          )}
          {groups.map((g) => (
            <div key={`${g.section}-${g.module}`} className="grid gap-3">
              <h3 className="mt-2 flex flex-wrap items-baseline gap-x-3 text-lg font-semibold text-ink">
                {g.label}
                <span className={cn("text-sm font-normal", g.rows.length > g.free ? "font-medium text-danger" : "text-muted")}>
                  {g.rows.length} {g.rows.length > g.free ? `— а свободно только ${g.free}` : `из ${g.free} свободных`}
                </span>
              </h3>
              <ol className="grid gap-3">
                {g.rows.map(({ d, i }, k) => (
                  <DraftCard
                    key={i}
                    d={d}
                    index={i}
                    position={g.taken + k + 1}
                    section={d.section}
                    meta={metaOf(d, i)}
                    onMeta={setMeta}
                  />
                ))}
              </ol>
            </div>
          ))}
        </section>
      )}

      <div className="sticky bottom-0 -mx-4 flex flex-wrap items-center gap-3 border-t border-line bg-canvas/90 px-4 py-4 backdrop-blur sm:mx-0 sm:rounded-card sm:border sm:px-5">
        <Button type="submit" disabled={!canSubmit} iconLeft={pending ? <Loader2 aria-hidden="true" className="size-4 animate-spin" /> : undefined}>
          {drafts.length > 0 ? `Добавить вопросов: ${drafts.length}` : "Добавить вопросы"}
        </Button>
        <p className="text-sm text-muted">
          {tooMany
            ? `Не хватает мест: ${overflow.map((g) => `${g.label} — лишних ${g.rows.length - g.free}`).join(", ")}.`
            : bad > 0
              ? "Исправьте вопросы с ошибками в тексте выше."
              : drafts.length > 0
                ? "Вопросы встанут в конец своих модулей. Потом их можно править по одному."
                : null}
        </p>
        <ActionStatus state={state} pending={pending} />
      </div>
    </form>
  );
}

function DraftCard({
  d,
  index,
  position,
  section,
  meta,
  onMeta,
}: {
  d: ImportDraft;
  index: number;
  position: number;
  section: SectionId;
  meta: Meta;
  onMeta: (i: number, patch: Partial<Meta>) => void;
}) {
  const ok = d.errors.length === 0;
  const preview: PublicQuestion = {
    id: `import-${index}`,
    section,
    domain: meta.domain,
    skill: meta.skill,
    difficulty: meta.difficulty,
    ...passageParts(d.passage),
    prompt: d.prompt || "—",
    choices: d.choices?.length === 4 ? (d.choices as [string, string, string, string]) : undefined,
  };
  const id = `imp-${index}`;

  return (
    <li>
      <Card padding="sm" className={cn("grid gap-3 p-4", !ok && "ring-2 ring-danger/40")}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-ink text-sm font-semibold text-canvas tabular-nums">
            {position}
          </span>
          {d.n !== position && <span className="text-xs text-muted">в тексте № {d.n}</span>}
          {d.choices ? <Badge tone="outline">A–D</Badge> : <Badge tone="outline">вписать ответ</Badge>}
          {d.passage && <Badge tone="neutral">есть текст</Badge>}
          {!d.explanation && <span className="text-xs text-muted">без разбора</span>}
          {ok && <Check aria-label="без ошибок" className="ml-auto size-4 text-ink" />}
        </div>

        {d.errors.length > 0 && (
          <ul className="grid gap-1 text-sm font-medium text-danger">
            {d.errors.map((e) => (
              <li key={e} className="flex items-start gap-2">
                <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                {e}
              </li>
            ))}
          </ul>
        )}

        {d.passage && <p className="line-clamp-2 text-sm text-muted">{plain(d.passage)}</p>}
        <p className="text-sm font-medium text-ink">{d.prompt ? plain(d.prompt) : "— вопрос не найден —"}</p>

        {d.choices ? (
          <ul className="grid gap-1 text-sm sm:grid-cols-2">
            {d.choices.map((c, k) => {
              const right = d.answer === LETTERS[k];
              return (
                <li key={k} className={cn("flex items-start gap-2 rounded-lg px-2 py-1", right ? "bg-ink text-canvas" : "text-ink")}>
                  <span className="font-semibold">{LETTERS[k]}</span>
                  <span className="min-w-0 break-words">{plain(c) || "—"}</span>
                  {right && <span className="sr-only">(правильный)</span>}
                </li>
              );
            })}
          </ul>
        ) : (
          d.answer && (
            <p className="text-sm text-ink">
              Ответ: <span className="font-semibold">{d.answer}</span>
            </p>
          )
        )}

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Select
            name={`${id}-module`}
            id={`${id}-module`}
            label="Модуль"
            value={meta.module}
            onChange={(e) => onMeta(index, { module: e.target.value as ModuleId })}
            options={MODULES.map((m) => ({ value: m, label: MODULE_LABELS[m] }))}
          />
          <Select
            name={`${id}-domain`}
            id={`${id}-domain`}
            label="Тема"
            value={meta.domain}
            onChange={(e) => {
              const dom = e.target.value as Domain;
              onMeta(index, { domain: dom, skill: DOMAIN_SKILLS[dom][0] });
            }}
            options={SECTION_DOMAINS[section].map((x) => ({ value: x, label: DOMAIN_LABELS[x] }))}
          />
          <Select
            name={`${id}-skill`}
            id={`${id}-skill`}
            label="Навык"
            value={meta.skill}
            onChange={(e) => onMeta(index, { domain: meta.domain, skill: e.target.value as Skill })}
            options={DOMAIN_SKILLS[meta.domain].map((s) => ({ value: s, label: SKILL_LABELS[s] }))}
          />
          <Select
            name={`${id}-difficulty`}
            id={`${id}-difficulty`}
            label="Сложность"
            value={meta.difficulty}
            onChange={(e) => onMeta(index, { difficulty: e.target.value as Difficulty })}
            options={(Object.keys(DIFFICULTY_LABELS) as Difficulty[]).map((x) => ({ value: x, label: DIFFICULTY_LABELS[x] }))}
          />
        </div>

        {d.prompt && (
          <details className="text-sm">
            <summary className="cursor-pointer font-medium text-ink">Как увидит ученик</summary>
            <div className="mt-3 space-y-6 rounded-2xl border border-line p-4">
              {hasStimulus(preview) && <Stimulus q={preview} />}
              <QuestionPanel
                q={preview}
                number={position}
                selected={d.answer || null}
                marked={false}
                onSelect={() => {}}
                onToggleMark={() => {}}
              />
            </div>
          </details>
        )}
      </Card>
    </li>
  );
}
