"use client";

import { useActionState, useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { ArrowDown, ArrowUp, ImagePlus, Loader2, Trash2 } from "lucide-react";
import { Button, Input, Select, Textarea } from "@/components/ui";
import { ActionStatus } from "@/components/admin/ActionForm";
import { useFormAction } from "@/components/cabinet/useFormAction";
import { QuestionPanel, Stimulus, hasStimulus } from "@/components/sat/QuestionView";
import { moveQuestion, saveMock, saveQuestion } from "@/app/admin/bank/actions";
import { IDLE } from "@/lib/action-state";
import {
  DEFAULT_MINUTES,
  DEFAULT_THRESHOLD,
  SECTION_LIMITS,
  type ModuleId,
  DIFFICULTY_LABELS,
  DOMAIN_SKILLS,
  IMAGE_MAX_BYTES,
  IMAGE_TYPES,
  imageUrl,
  SAT_IMAGES_BUCKET,
  SECTION_DOMAINS,
  type BankQuestion,
  type Difficulty,
  type Mock,
} from "@/lib/sat/bank-shared";
import { DOMAIN_LABELS, LETTERS, SECTION_TITLES, SKILL_LABELS, type Domain, type PublicQuestion, type SectionId, type Skill } from "@/lib/sat/types";
import { getBrowserClient } from "@/lib/supabase/client";
import { passageParts } from "@/lib/sat/passage";
import { cn } from "@/lib/utils";

const spinner = <Loader2 className="size-4 animate-spin" aria-hidden="true" />;

// ---------------------------------------------------------------------------
// Пробник: название, описание, время
// ---------------------------------------------------------------------------

export function MockForm({ mock }: { mock?: Mock }) {
  const { state, pending, errors, form } = useFormAction(saveMock);
  const p = mock ? `mock-${mock.id}` : "mock-new";
  return (
    <form {...form} className="grid gap-4 sm:grid-cols-2">
      <input type="hidden" name="id" value={mock?.id ?? ""} />
      <Input
        name="title"
        id={`${p}-title`}
        label="Название"
        placeholder="Practice Test 1"
        defaultValue={mock?.title ?? ""}
        maxLength={200}
        error={errors.title}
        wrapperClassName="sm:col-span-2"
      />
      <Input
        name="rwMinutes"
        id={`${p}-rw`}
        label="Reading and Writing, минут на модуль"
        type="number"
        min={1}
        max={180}
        defaultValue={mock?.rw_minutes ?? DEFAULT_MINUTES.rw}
        error={errors.rwMinutes}
      />
      <Input
        name="mathMinutes"
        id={`${p}-math`}
        label="Math, минут на модуль"
        type="number"
        min={1}
        max={180}
        defaultValue={mock?.math_minutes ?? DEFAULT_MINUTES.math}
        error={errors.mathMinutes}
      />
      <Input
        name="rwThreshold"
        id={`${p}-rw-threshold`}
        label="RW: порог для сложного модуля 2"
        type="number"
        min={1}
        max={SECTION_LIMITS.rw}
        placeholder={String(DEFAULT_THRESHOLD.rw)}
        defaultValue={mock?.rw_threshold ?? ""}
        hint={`Верных в модуле 1 из ${SECTION_LIMITS.rw}. Пусто — ${DEFAULT_THRESHOLD.rw}.`}
        error={errors.rwThreshold}
      />
      <Input
        name="mathThreshold"
        id={`${p}-math-threshold`}
        label="Math: порог для сложного модуля 2"
        type="number"
        min={1}
        max={SECTION_LIMITS.math}
        placeholder={String(DEFAULT_THRESHOLD.math)}
        defaultValue={mock?.math_threshold ?? ""}
        hint={`Верных в модуле 1 из ${SECTION_LIMITS.math}. Пусто — ${DEFAULT_THRESHOLD.math}.`}
        error={errors.mathThreshold}
      />
      <p className="text-xs leading-relaxed text-muted sm:col-span-2">
        Порог нужен только адаптивным разделам. College Board не публикует точное правило — значения по умолчанию (~60%)
        это наше допущение, меняйте под свои вопросы.
      </p>
      <Textarea
        name="description"
        id={`${p}-description`}
        label="Описание для ученика"
        optional
        rows={3}
        maxLength={2000}
        placeholder="Например: темы недели 3 — линейные функции и связки"
        defaultValue={mock?.description ?? ""}
        error={errors.description}
        wrapperClassName="sm:col-span-2"
      />
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <Button type="submit" disabled={pending} iconLeft={pending ? spinner : undefined}>
          {mock ? "Сохранить" : "Создать пробник"}
        </Button>
        <ActionStatus state={state} pending={pending} />
      </div>
    </form>
  );
}

// ---------------------------------------------------------------------------
// Вопрос: форма + предпросмотр «как увидит ученик»
// ---------------------------------------------------------------------------

type Img = { path: string; width: number; height: number; alt: string; local?: string };

const MARKUP_HELP: [string, string][] = [
  ["<u>слово</u>", "подчеркнуть (вопросы на слово/фрагмент)"],
  ["<i>текст</i>", "курсив (названия книг)"],
  ["x<sup>2</sup>", "степень"],
  ["<frac>3|4</frac>", "дробь 3/4"],
  ["______", "пропуск в тексте (4+ подчёркивания)"],
];

export function QuestionEditor({
  mockId,
  section,
  module,
  question,
  number,
  allowNext,
}: {
  mockId: string;
  section: SectionId;
  module: ModuleId;
  question?: BankQuestion;
  number: number;
  /** Показать «Сохранить и добавить следующий». */
  allowNext: boolean;
}) {
  const { state, pending, errors, form } = useFormAction(saveQuestion);
  const firstDomain = SECTION_DOMAINS[section][0];
  const [domain, setDomain] = useState<Domain>(question?.domain ?? firstDomain);
  const [skill, setSkill] = useState<Skill>(question?.skill ?? DOMAIN_SKILLS[firstDomain][0]);
  const [difficulty, setDifficulty] = useState<Difficulty>(question?.difficulty ?? "medium");
  const [kind, setKind] = useState<"mcq" | "spr">(question && !question.choices ? "spr" : "mcq");
  const [passage, setPassage] = useState(question?.passage ?? "");
  const [prompt, setPrompt] = useState(question?.prompt ?? "");
  const [choices, setChoices] = useState<string[]>(question?.choices ?? ["", "", "", ""]);
  const [letter, setLetter] = useState(question?.choices ? question.answer : "");
  const [spr, setSpr] = useState(question && !question.choices ? question.answer : "");
  const [explanation, setExplanation] = useState(question?.explanation ?? "");
  const [img, setImg] = useState<Img | null>(
    question?.image_path && question.image_width && question.image_height
      ? { path: question.image_path, width: question.image_width, height: question.image_height, alt: question.image_alt ?? "" }
      : null,
  );
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const p = question ? `q-${question.id}` : "q-new";
  const math = section === "math";

  async function upload(file: File) {
    setUploadError(null);
    if (!(IMAGE_TYPES as readonly string[]).includes(file.type)) {
      setUploadError("Подходят PNG, JPG или WEBP.");
      return;
    }
    if (file.size > IMAGE_MAX_BYTES) {
      setUploadError("Файл больше 2 МБ — сожмите картинку.");
      return;
    }
    const local = URL.createObjectURL(file);
    let size: { w: number; h: number };
    try {
      size = await new Promise((resolve, reject) => {
        const el = new window.Image();
        el.onload = () => resolve({ w: el.naturalWidth, h: el.naturalHeight });
        el.onerror = reject;
        el.src = local;
      });
    } catch {
      setUploadError("Не удалось открыть картинку.");
      return;
    }
    const sb = getBrowserClient();
    if (!sb) {
      setUploadError("Supabase не подключён.");
      return;
    }
    const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
    const path = `mocks/${mockId}/${crypto.randomUUID()}.${ext}`;
    setUploading(true);
    const { error } = await sb.storage
      .from(SAT_IMAGES_BUCKET)
      .upload(path, file, { contentType: file.type, upsert: false, cacheControl: "31536000" });
    setUploading(false);
    if (error) {
      console.error("[bank] загрузка картинки:", error.message);
      setUploadError("Не удалось загрузить. Проверьте, что выполнена миграция банка вопросов, и попробуйте ещё раз.");
      return;
    }
    setImg({ path, width: size.w, height: size.h, alt: img?.alt ?? "", local });
  }

  function onFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (file) void upload(file);
  }

  function onDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) void upload(file);
  }

  function onPaste(e: React.ClipboardEvent<HTMLDivElement>) {
    const file = [...e.clipboardData.files].find((f) => f.type.startsWith("image/"));
    if (file) {
      e.preventDefault();
      void upload(file);
    }
  }

  // Предпросмотр — тот же компонент, что в тесте
  const preview: PublicQuestion = {
    id: "preview",
    section,
    domain,
    skill,
    difficulty,
    ...passageParts(passage),
    figure: img
      ? { kind: "image", src: img.local ?? imageUrl(img.path), width: img.width, height: img.height, alt: img.alt || "Рисунок к заданию" }
      : undefined,
    prompt: prompt || "Текст вопроса",
    choices: kind === "mcq" ? (choices.map((c, i) => c || `Вариант ${LETTERS[i]}`) as [string, string, string, string]) : undefined,
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start">
      <form {...form} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <input type="hidden" name="id" value={question?.id ?? ""} />
        <input type="hidden" name="mockId" value={mockId} />
        <input type="hidden" name="section" value={section} />
        <input type="hidden" name="module" value={module} />
        <input type="hidden" name="kind" value={kind} />
        <input type="hidden" name="imagePath" value={img?.path ?? ""} />
        <input type="hidden" name="imageWidth" value={img?.width ?? ""} />
        <input type="hidden" name="imageHeight" value={img?.height ?? ""} />

        <Select
          name="domain"
          id={`${p}-domain`}
          label="Тема"
          value={domain}
          onChange={(e) => {
            const d = e.target.value as Domain;
            setDomain(d);
            setSkill(DOMAIN_SKILLS[d][0]);
          }}
          options={SECTION_DOMAINS[section].map((d) => ({ value: d, label: DOMAIN_LABELS[d] }))}
          error={errors.domain}
        />
        <Select
          name="skill"
          id={`${p}-skill`}
          label="Навык"
          value={skill}
          onChange={(e) => setSkill(e.target.value as Skill)}
          options={DOMAIN_SKILLS[domain].map((s) => ({ value: s, label: SKILL_LABELS[s] }))}
          error={errors.skill}
        />
        <Select
          name="difficulty"
          id={`${p}-difficulty`}
          label="Сложность"
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value as Difficulty)}
          options={(Object.keys(DIFFICULTY_LABELS) as Difficulty[]).map((d) => ({ value: d, label: DIFFICULTY_LABELS[d] }))}
        />

        {math && (
          <fieldset className="sm:col-span-2">
            <legend className="mb-2 text-sm font-medium text-ink">Тип ответа</legend>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ["mcq", "Варианты A–D"],
                  ["spr", "Вписать ответ"],
                ] as const
              ).map(([k, label]) => (
                <label
                  key={k}
                  className={cn(
                    "cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink",
                    kind === k ? "border-ink bg-ink text-canvas" : "border-line-strong text-ink hover:border-ink/50",
                  )}
                >
                  <input type="radio" name="kindPick" value={k} checked={kind === k} onChange={() => setKind(k)} className="sr-only" />
                  {label}
                </label>
              ))}
            </div>
            {errors.kind && <p className="mt-2 text-xs font-medium text-danger">{errors.kind}</p>}
          </fieldset>
        )}

        <Textarea
          name="passage"
          id={`${p}-passage`}
          label={math ? "Условие" : "Текст (passage)"}
          optional
          rows={math ? 3 : 7}
          maxLength={6000}
          value={passage}
          onChange={(e) => setPassage(e.target.value)}
          error={errors.passage}
          hint={
            math
              ? "Короткая формула или система уравнений — по центру. Можно оставить пустым и писать всё в вопросе."
              : "Для двух текстов: «Text 1» и «Text 2» с новой строки. Заметки студента — каждая с новой строки через «• »."
          }
          wrapperClassName="sm:col-span-2"
        />

        {/* Картинка */}
        <div className="flex flex-col gap-2 sm:col-span-2">
          <p className="text-sm font-medium text-ink">
            Картинка <span className="font-normal text-muted">· график, таблица, фигура — необязательно</span>
          </p>
          {img ? (
            <div className="flex flex-col gap-3 rounded-2xl border border-line-strong p-3 sm:flex-row sm:items-start">
              {/* eslint-disable-next-line @next/next/no-img-element -- локальный предпросмотр (blob:) */}
              <img
                src={img.local ?? imageUrl(img.path)}
                alt=""
                className="max-h-40 w-auto self-start rounded-lg border border-line object-contain"
              />
              <div className="flex min-w-0 flex-1 flex-col gap-3">
                <Input
                  name="imageAlt"
                  id={`${p}-alt`}
                  label="Описание картинки"
                  hint="Для экранных чтецов: что изображено, без ответа"
                  value={img.alt}
                  maxLength={500}
                  onChange={(e) => setImg({ ...img, alt: e.target.value })}
                  error={errors.imageAlt}
                />
                <div className="flex flex-wrap gap-2">
                  <Button type="button" variant="secondary" size="sm" onClick={() => fileRef.current?.click()} disabled={uploading}>
                    Заменить
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setImg(null)}
                    iconLeft={<Trash2 aria-hidden="true" className="size-4" />}
                  >
                    Убрать
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div
              role="button"
              tabIndex={0}
              onClick={() => fileRef.current?.click()}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), fileRef.current?.click())}
              onDragOver={(e) => e.preventDefault()}
              onDrop={onDrop}
              onPaste={onPaste}
              aria-label="Загрузить картинку: нажмите, перетащите файл или вставьте из буфера"
              className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-line-strong px-4 py-6 text-center text-sm text-muted transition-colors hover:border-ink/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              {uploading ? spinner : <ImagePlus aria-hidden="true" className="size-5" />}
              {uploading ? "Загружаем…" : "Нажмите, перетащите файл или вставьте скриншот (Ctrl+V)"}
              <span className="text-xs">PNG, JPG или WEBP до 2 МБ</span>
            </div>
          )}
          <input ref={fileRef} type="file" accept={IMAGE_TYPES.join(",")} onChange={onFile} className="sr-only" tabIndex={-1} aria-hidden="true" />
          {(uploadError || errors.imagePath) && (
            <p role="alert" className="text-xs font-medium text-danger">
              {uploadError ?? errors.imagePath}
            </p>
          )}
        </div>

        <Textarea
          name="prompt"
          id={`${p}-prompt`}
          label="Вопрос"
          rows={2}
          maxLength={2000}
          placeholder={math ? "What is the value of x?" : "Which choice completes the text with the most logical and precise word or phrase?"}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          error={errors.prompt}
          wrapperClassName="sm:col-span-2"
        />

        {kind === "mcq" ? (
          <fieldset className="sm:col-span-2">
            <legend className="mb-2 text-sm font-medium text-ink">Варианты — отметьте правильный</legend>
            <div className="grid gap-3">
              {LETTERS.map((l, i) => {
                const key = `choice${l}` as const;
                return (
                  <div key={l} className="flex items-start gap-3">
                    <label
                      className={cn(
                        "mt-1.5 flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border text-sm font-semibold transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink",
                        letter === l ? "border-ink bg-ink text-canvas" : "border-line-strong text-ink hover:border-ink/50",
                      )}
                    >
                      <input
                        type="radio"
                        name="letter"
                        value={l}
                        checked={letter === l}
                        onChange={() => setLetter(l)}
                        className="sr-only"
                        aria-label={`Вариант ${l} — правильный`}
                      />
                      {l}
                    </label>
                    <Input
                      name={key}
                      id={`${p}-${key}`}
                      label={`Вариант ${l}`}
                      value={choices[i]}
                      maxLength={1000}
                      onChange={(e) => setChoices(choices.map((c, k) => (k === i ? e.target.value : c)))}
                      error={errors[key]}
                      wrapperClassName="flex-1 [&>label]:sr-only"
                    />
                  </div>
                );
              })}
            </div>
            {errors.letter && <p className="mt-2 text-xs font-medium text-danger">{errors.letter}</p>}
          </fieldset>
        ) : (
          <Input
            name="spr"
            id={`${p}-spr`}
            label="Правильный ответ"
            placeholder="3/4"
            value={spr}
            maxLength={6}
            onChange={(e) => setSpr(e.target.value.replace(/[^0-9.,/-]/g, ""))}
            error={errors.spr}
            hint="Ответ ученика засчитается, если он равен этому числу: 3/4, 0.75 и .75 — один ответ."
            wrapperClassName="sm:col-span-2"
          />
        )}

        <Textarea
          name="explanation"
          id={`${p}-explanation`}
          label="Разбор"
          optional
          rows={4}
          maxLength={5000}
          value={explanation}
          onChange={(e) => setExplanation(e.target.value)}
          error={errors.explanation}
          hint="Ученик увидит его после теста: почему верный ответ верный и в чём ловушка остальных."
          wrapperClassName="sm:col-span-2"
        />

        <details className="text-sm text-muted sm:col-span-2">
          <summary className="cursor-pointer font-medium text-ink">Как оформить текст</summary>
          <dl className="mt-3 grid gap-2">
            {MARKUP_HELP.map(([code, what]) => (
              <div key={code} className="flex flex-wrap gap-x-3">
                <dt>
                  <code className="rounded bg-canvas px-1.5 py-0.5 text-ink">{code}</code>
                </dt>
                <dd>{what}</dd>
              </div>
            ))}
          </dl>
        </details>

        <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
          <Button type="submit" disabled={pending || uploading} iconLeft={pending ? spinner : undefined}>
            {question ? "Сохранить" : "Сохранить вопрос"}
          </Button>
          {allowNext && (
            <Button type="submit" name="next" value="1" variant="secondary" disabled={pending || uploading}>
              Сохранить и добавить следующий
            </Button>
          )}
          <ActionStatus state={state} pending={pending} />
        </div>
      </form>

      <aside aria-label="Предпросмотр" className="lg:sticky lg:top-6">
        <p className="mb-3 text-xs font-medium tracking-wide text-muted uppercase">
          Предпросмотр · {SECTION_TITLES[section]} · вопрос {number}
        </p>
        <div className="space-y-6 rounded-card border border-line/70 bg-surface p-5 shadow-soft sm:p-6">
          {hasStimulus(preview) && <Stimulus q={preview} />}
          <QuestionPanel
            q={preview}
            number={number}
            selected={kind === "mcq" ? letter || null : spr || null}
            marked={false}
            onSelect={(v) => (kind === "mcq" ? setLetter(v) : setSpr(v))}
            onToggleMark={() => {}}
          />
        </div>
        <p className="mt-3 text-xs text-muted">
          {kind === "mcq" ? "Выделен правильный вариант — ученик его не увидит." : "В поле — правильный ответ; ученик увидит пустое поле."}
        </p>
      </aside>
    </div>
  );
}

/** Стрелки «выше / ниже» у вопроса в списке. */
export function QuestionMove({ id, first, last }: { id: string; first: boolean; last: boolean }) {
  const [state, action, pending] = useActionState(moveQuestion, IDLE);
  const btn =
    "flex size-8 items-center justify-center rounded-full text-muted transition-colors hover:bg-ink/5 hover:text-ink disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-ink";
  return (
    <form action={action} className="flex items-center" aria-busy={pending}>
      <input type="hidden" name="id" value={id} />
      <button type="submit" name="dir" value="up" disabled={first || pending} aria-label="Выше" className={btn}>
        <ArrowUp aria-hidden="true" className="size-4" />
      </button>
      <button type="submit" name="dir" value="down" disabled={last || pending} aria-label="Ниже" className={btn}>
        <ArrowDown aria-hidden="true" className="size-4" />
      </button>
      {state.status === "error" && (
        <span role="alert" className="sr-only">
          {state.message}
        </span>
      )}
    </form>
  );
}
