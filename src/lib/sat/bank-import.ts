/**
 * Импорт вопросов в банк из вставленного текста или JSON.
 * Чистые функции без секретов: разбор идёт в браузере (живой предпросмотр),
 * а сервер заново проверяет каждый вопрос zod-схемой перед записью.
 */
import { DIFFICULTY_LABELS, DOMAIN_SKILLS, SECTION_DOMAINS, type Difficulty, type ModuleId } from "./bank-shared";
import { parseNumeric, SPR_PATTERN } from "./score";
import { DOMAIN_LABELS, LETTERS, SKILL_LABELS, type Domain, type SectionId, type Skill } from "./types";

export type ImportDraft = {
  /** Раздел: из метки «# MATH» в тексте или тот, что выбран на странице. */
  section: SectionId;
  /** Номер из текста («1.», «Question 1») или порядковый. */
  n: number;
  passage: string;
  prompt: string;
  /** 4 варианта или null — вписываемый ответ (только Math). */
  choices: string[] | null;
  /** Буква A–D или число для вписываемого ответа. */
  answer: string;
  explanation: string;
  domain: Domain | null;
  skill: Skill | null;
  difficulty: Difficulty | null;
  /** Модуль из метки в тексте («=== EASY ===»); null — тот, что выбран на странице. */
  module: ModuleId | null;
  errors: string[];
};

/** Что уходит на сервер: вопрос с уже выбранными темой, навыком и сложностью. */
export type ImportItem = {
  section: SectionId;
  passage: string;
  prompt: string;
  choices: string[] | null;
  answer: string;
  explanation: string;
  domain: Domain;
  skill: Skill;
  difficulty: Difficulty;
  module: ModuleId;
};

export type ImportResult = { drafts: ImportDraft[]; format: "text" | "json" | "empty"; notes: string[] };

// ---------------------------------------------------------------------------
// Метки темы, навыка и сложности
// ---------------------------------------------------------------------------

const norm = (s: string) => s.toLowerCase().replace(/ё/g, "е").replace(/[^a-zа-я0-9]+/g, " ").trim();

function findDomain(raw: string, section: SectionId): Domain | null {
  const v = norm(raw);
  if (!v) return null;
  return (
    SECTION_DOMAINS[section].find((d) => norm(d) === v || norm(DOMAIN_LABELS[d]) === v) ??
    SECTION_DOMAINS[section].find((d) => norm(DOMAIN_LABELS[d]).startsWith(v) || v.startsWith(norm(d))) ??
    null
  );
}

function findSkill(raw: string, section: SectionId): Skill | null {
  const v = norm(raw);
  if (!v) return null;
  const skills = SECTION_DOMAINS[section].flatMap((d) => DOMAIN_SKILLS[d]);
  return (
    skills.find((s) => norm(s) === v || norm(SKILL_LABELS[s]) === v) ??
    skills.find((s) => norm(SKILL_LABELS[s]).startsWith(v)) ??
    null
  );
}

const DIFFICULTY_WORDS: Record<string, Difficulty> = {
  easy: "easy",
  medium: "medium",
  hard: "hard",
  легкий: "easy",
  легкая: "easy",
  средний: "medium",
  средняя: "medium",
  сложный: "hard",
  сложная: "hard",
  трудный: "hard",
  "1": "easy",
  "2": "medium",
  "3": "hard",
};

function findDifficulty(raw: string): Difficulty | null {
  const v = norm(raw);
  if (DIFFICULTY_WORDS[v]) return DIFFICULTY_WORDS[v];
  const byLabel = (Object.keys(DIFFICULTY_LABELS) as Difficulty[]).find((d) => norm(DIFFICULTY_LABELS[d]) === v);
  return byLabel ?? null;
}

/** Тема по навыку, если тема не указана. */
export function domainOfSkill(skill: Skill): Domain {
  return (Object.keys(DOMAIN_SKILLS) as Domain[]).find((d) => DOMAIN_SKILLS[d].includes(skill)) ?? "algebra";
}

// ---------------------------------------------------------------------------
// Ответ
// ---------------------------------------------------------------------------

/** «B», «(B)», «Choice B», «B. Because…», «3/4», «.75» → { answer, rest }. */
function splitAnswer(raw: string): { answer: string; rest: string } {
  const v = raw.trim().replace(/^(?:choice|option|вариант)\s+/i, "");
  const letter = /^\(?([A-Da-d])\)?(?=$|[\s.,:;)—–-])[\s.,:;)—–-]*([\s\S]*)$/.exec(v);
  if (letter) return { answer: letter[1].toUpperCase(), rest: letter[2].trim() };
  const num = /^(-?[\d.,/]+)(?=$|\s)\s*([\s\S]*)$/.exec(v.replace(/−/g, "-"));
  if (num) return { answer: num[1].replace(",", "."), rest: num[2].trim() };
  return { answer: v, rest: "" };
}

// ---------------------------------------------------------------------------
// Разбор текста
// ---------------------------------------------------------------------------

/** «Question 3», «Вопрос 3:», «3.», «3)» или номер отдельной строкой «3» (как в PDF). */
const HEADER_RE =
  /^\s*(?:(?:question|вопрос|задание|q|№)\s*#?\s*(\d{1,3})\b\s*[.:)\-–—]?|(\d{1,3})\s*[.)](?=\s|$)|(\d{1,3})(?=\s*$))\s*(.*)$/i;
const SEPARATOR_RE = /^\s*(?:-{3,}|={3,}|\*{3,}|_{3,})\s*$/;
const KEY_RE = /^\s*(?:answer\s*key|answers|ответы|ключи?(?:\s+ответов)?)\s*(?::\s*(.*)|$)/i;
const TAGS: [RegExp, Tag][] = [
  [/^\s*(?:passage|text|текст|условие|stimulus)\s*:\s*(.*)$/i, "passage"],
  [/^\s*(?:question|prompt|вопрос)\s*:\s*(.*)$/i, "prompt"],
  [/^\s*(?:correct\s+answer|answer|правильный\s+ответ|ответ|key)\s*[:\-–—]\s*(.*)$/i, "answer"],
  [/^\s*(?:explanation|rationale|solution|разбор|объяснение|решение|пояснение)\s*:\s*(.*)$/i, "explanation"],
  [/^\s*(?:domain|тема|раздел)\s*:\s*(.*)$/i, "domain"],
  [/^\s*(?:skill|навык|тип)\s*:\s*(.*)$/i, "skill"],
  [/^\s*(?:difficulty|level|сложность|уровень)\s*:\s*(.*)$/i, "difficulty"],
];
type Tag = "passage" | "prompt" | "answer" | "explanation" | "domain" | "skill" | "difficulty";

/** «A) текст», «(A) текст», «A. текст», «a) текст», со звёздочкой/галочкой у правильного. */
const CHOICE_RE = /^\s*([*✓✔])?\s*(?:\(([A-Da-d])\)|([A-D])\s*[).:]|([a-d])\))\s*(.*)$/;
const INLINE_CHOICES_RE = /^\s*\(?A[).:]\s*(.+?)\s+\(?B[).:]\s*(.+?)\s+\(?C[).:]\s*(.+?)\s+\(?D[).:]\s*(.+?)\s*$/;
const CORRECT_MARK_RE = /\s*(?:[*✓✔]|\((?:correct|верный|правильный|правильно)\))\s*$/i;
const PROMPT_STEM_RE =
  /^(?:which|what|how|why|when|where|who|based on|according to|in the|as used|the (?:student|author|researcher)|if |for what|какой|какая|что|сколько|чему)/i;

type Block = {
  n: number | null;
  lines: string[];
};

/** Делит текст на блоки по нумерации («1.», «Question 2») или разделителям «---». */
function splitBlocks(lines: string[]): { blocks: Block[]; keyLines: string[] } {
  const blocks: Block[] = [];
  const keyLines: string[] = [];
  let cur: Block | null = null;
  let inKey = false;
  let lastN = 0;
  const hasChoicesOrAnswer = (b: Block) =>
    b.lines.some((l) => CHOICE_RE.test(l) || INLINE_CHOICES_RE.test(l) || TAGS[2][0].test(l));
  const anyHeader = lines.some((l) => HEADER_RE.test(l));

  for (const line of lines) {
    if (inKey) {
      keyLines.push(line);
      continue;
    }
    const key = KEY_RE.exec(line);
    if (key) {
      inKey = true;
      if (key[1]) keyLines.push(key[1]);
      continue;
    }
    if (SEPARATOR_RE.test(line)) {
      if (cur && cur.lines.some((l) => l.trim())) blocks.push(cur);
      cur = { n: null, lines: [] };
      continue;
    }
    const h = HEADER_RE.exec(line);
    if (h) {
      const n = Number(h[1] ?? h[2] ?? h[3]);
      const explicit = Boolean(h[1]);
      // «2.» внутри текста — не новый вопрос, если номер не следующий и у текущего ещё нет вариантов/ответа.
      // Номер первой строкой после «---» — всегда заголовок (нумерация может идти не с 1).
      const fresh = !cur || !cur.lines.some((l) => l.trim());
      if (fresh || explicit || n === lastN + 1 || hasChoicesOrAnswer(cur!)) {
        if (cur && cur.lines.some((l) => l.trim())) blocks.push(cur);
        cur = { n, lines: h[4] ? [h[4]] : [] };
        lastN = n;
        continue;
      }
    }
    if (!cur) {
      // Текст до первого номера (заголовок, инструкция) пропускаем, если номера вообще есть
      if (anyHeader) continue;
      cur = { n: null, lines: [] };
    }
    cur.lines.push(line);
  }
  if (cur && cur.lines.some((l) => l.trim())) blocks.push(cur);
  return { blocks, keyLines };
}

/** Ключ ответов: «1. B  2) C  3 - 3/4» или «1-B, 2-C». */
function parseKey(lines: string[]): Map<number, string> {
  const key = new Map<number, string>();
  const re = /(\d{1,3})\s*[.):\-–—]?\s*(\(?[A-Da-d]\)?(?![A-Za-z])|-?[\d]*[.,/]?\d+)/g;
  for (const line of lines) {
    for (const m of line.matchAll(re)) {
      key.set(Number(m[1]), splitAnswer(m[2]).answer);
    }
  }
  return key;
}

/** Абзацы: пустая строка — граница. */
function paragraphs(lines: string[]): string[][] {
  const out: string[][] = [];
  let cur: string[] = [];
  for (const l of lines) {
    if (l.trim()) cur.push(l.trim());
    else if (cur.length) {
      out.push(cur);
      cur = [];
    }
  }
  if (cur.length) out.push(cur);
  return out;
}

const KEEP_BREAK_RE = /^(?:[•·▪◦\-–*]\s|\||text\s*\d\b|текст\s*\d\b|(?:table|таблица|note|примечание)\s*:)/i;
const LABEL_LINE_RE = /^(?:text|текст)\s*\d\s*:?$/i;

/** Склеивает строки, разорванные при копировании из PDF. Маркеры «• » и «Text 1» — с новой строки. */
function unwrap(lines: string[]): string {
  // Стихи: от трёх строк, и каждая следующая начинается с заглавной — переносы сохраняем
  if (lines.length >= 3 && lines.slice(1).every((l) => /^[\p{Lu}"“«'‘(\[]/u.test(l))) return lines.join("\n");
  return lines.reduce(
    (acc, l, i) => (i === 0 ? l : KEEP_BREAK_RE.test(l) || LABEL_LINE_RE.test(lines[i - 1]) ? `${acc}\n${l}` : `${acc} ${l}`),
    "",
  );
}

function parseBlock(block: Block, index: number, section: SectionId): Omit<ImportDraft, "section"> {
  const explicit: Partial<Record<"passage" | "prompt" | "explanation", string[]>> = {};
  const body: string[] = [];
  const after: string[] = [];
  const choices: string[] = [];
  let answer = "";
  let markedAnswer = "";
  let domain: Domain | null = null;
  let skill: Skill | null = null;
  let difficulty: Difficulty | null = null;
  let mode: "body" | "passage" | "prompt" | "choices" | "explanation" | "after" = "body";
  const errors: string[] = [];

  for (const line of block.lines) {
    // Теги
    const tag = TAGS.find(([re]) => re.test(line));
    if (tag) {
      const rest = (tag[0].exec(line)?.[1] ?? "").trim();
      switch (tag[1]) {
        case "passage":
        case "prompt":
        case "explanation":
          explicit[tag[1]] = rest ? [rest] : [];
          mode = tag[1];
          break;
        case "answer": {
          const a = splitAnswer(rest);
          answer = a.answer;
          if (a.rest) explicit.explanation = [...(explicit.explanation ?? []), a.rest];
          mode = "explanation";
          if (!explicit.explanation) explicit.explanation = [];
          break;
        }
        case "domain":
          domain = findDomain(rest, section);
          if (!domain && rest) errors.push(`Тема «${rest}» не найдена — выберите вручную`);
          break;
        case "skill":
          skill = findSkill(rest, section);
          if (!skill && rest) errors.push(`Навык «${rest}» не найден — выберите вручную`);
          break;
        case "difficulty":
          difficulty = findDifficulty(rest);
          break;
      }
      continue;
    }

    if (mode === "passage" || mode === "prompt" || mode === "explanation") {
      // После «Passage:» / «Question:» начались варианты — переходим к ним
      const choiceA = CHOICE_RE.exec(line)?.slice(2, 5).some((x) => x?.toUpperCase() === "A") || INLINE_CHOICES_RE.test(line);
      if (mode !== "explanation" && choices.length === 0 && choiceA) {
        mode = "body";
      } else {
        explicit[mode]!.push(line);
        continue;
      }
    }

    // Все 4 варианта в одной строке (часто в Math)
    if (choices.length === 0) {
      const inline = INLINE_CHOICES_RE.exec(line);
      if (inline) {
        for (let i = 0; i < 4; i++) {
          const raw = inline[i + 1];
          if (CORRECT_MARK_RE.test(raw)) markedAnswer = LETTERS[i];
          choices.push(raw.replace(CORRECT_MARK_RE, "").trim());
        }
        mode = "choices";
        continue;
      }
    }

    // Вариант: принимаем только следующую по порядку букву
    const c = CHOICE_RE.exec(line);
    const letter = c ? (c[2] ?? c[3] ?? c[4]).toUpperCase() : null;
    if (c && letter === LETTERS[choices.length] && choices.length < 4) {
      let text = c[5].trim();
      if (c[1] || CORRECT_MARK_RE.test(text)) markedAnswer = letter;
      text = text.replace(CORRECT_MARK_RE, "").trim();
      choices.push(text);
      mode = "choices";
      continue;
    }

    if (mode === "choices") {
      if (!line.trim()) {
        if (choices.length === 4) mode = "after";
        continue;
      }
      // Продолжение варианта на следующей строке
      choices[choices.length - 1] = `${choices[choices.length - 1]} ${line.trim()}`.trim();
      continue;
    }
    if (mode === "after") {
      after.push(line);
      continue;
    }
    body.push(line);
  }

  // Текст и вопрос
  let passage = "";
  let prompt = "";
  const math = section === "math";
  const join = (ls: string[]) => (math ? ls.join("\n") : unwrap(ls));
  /** Без явного «Question:» вопрос — последний абзац или последняя строка-вопрос. */
  const split = (paras: string[][]) => {
    if (paras.length > 1) {
      prompt = paras[paras.length - 1].join(" ");
      passage = paras.slice(0, -1).map(join).join("\n\n");
      return;
    }
    const p = paras[0];
    if (!p) return;
    let cut = -1;
    for (let i = p.length - 1; i > 0; i--) {
      if (PROMPT_STEM_RE.test(p[i]) || (p[i].endsWith("?") && !p[i - 1].endsWith("?"))) {
        cut = i;
        break;
      }
    }
    if (cut > 0) {
      passage = join(p.slice(0, cut));
      prompt = p.slice(cut).join(" ");
    } else {
      prompt = p.join(" ");
    }
  };
  const bodyParas = paragraphs(body);
  const passParas = explicit.passage ? paragraphs(explicit.passage) : [];
  if (explicit.prompt) {
    prompt = explicit.prompt.map((l) => l.trim()).filter(Boolean).join(" ");
    passage = [...passParas, ...bodyParas].map(join).join("\n\n");
  } else if (passParas.length && bodyParas.length) {
    passage = passParas.map(join).join("\n\n");
    prompt = bodyParas.map((p) => p.join(" ")).join(" ");
  } else {
    split(passParas.length ? passParas : bodyParas);
  }

  let explanation = [...(explicit.explanation ?? []), ...after].join("\n").trim();
  explanation = explanation.replace(/\n{3,}/g, "\n\n");
  if (!answer && markedAnswer) answer = markedAnswer;

  return {
    n: block.n ?? index + 1,
    passage: passage.trim(),
    prompt: prompt.trim(),
    choices: choices.length ? choices : null,
    answer,
    explanation,
    domain,
    skill,
    difficulty,
    module: null,
    errors,
  };
}

// ---------------------------------------------------------------------------
// Метки модулей
// ---------------------------------------------------------------------------

const MODULE_FILLER = new Set([
  "module",
  "модуль",
  "m1",
  "m2",
  "1",
  "2",
  "первый",
  "второй",
  "part",
  "часть",
  "version",
  "вариант",
  "questions",
  "вопросы",
]);
const MODULE_WORDS: Record<string, ModuleId> = {
  baseline: "m1",
  базовый: "m1",
  базовая: "m1",
  easy: "easy",
  easier: "easy",
  легкий: "easy",
  легкая: "easy",
  простой: "easy",
  hard: "hard",
  harder: "hard",
  сложный: "hard",
  сложная: "hard",
  трудный: "hard",
};

/**
 * Строка-метка модуля: «=== BASELINE ===», «## Module 2 — Hard», «Модуль 2: лёгкий»,
 * «Module 1», «M1». Обычный текст и строки вопросов меткой не считаются.
 */
export function moduleMarker(line: string): ModuleId | null {
  if (line.length > 60) return null;
  const tokens = norm(line).split(" ").filter(Boolean);
  if (tokens.length === 0 || tokens.length > 5) return null;
  const rest = tokens.filter((t) => !MODULE_FILLER.has(t));
  if (rest.length === 1) return MODULE_WORDS[rest[0]] ?? null;
  if (rest.length === 0 && (tokens.includes("m1") || (tokens.includes("1") && tokens.some((t) => t === "module" || t === "модуль")))) {
    return "m1";
  }
  return null;
}

/**
 * Строка-метка раздела: «# READING AND WRITING», «### MATH», «==== MATH ====», «# Раздел: Математика».
 * Нужен знак # или === — чтобы слово «Math» в тексте вопроса не считалось меткой.
 */
const SECTION_RE =
  /^\s*(?:#{1,6}|={3,})\s*(?:section|раздел)?\s*[:\-–—]?\s*(reading\s*(?:and|&|и)\s*writing|rw|math|математика)\s*(?:#{1,6}|={3,})?\s*$/i;

export function sectionMarker(line: string): SectionId | null {
  const m = SECTION_RE.exec(line);
  if (!m) return null;
  return /^(?:math|математика)$/i.test(m[1]) ? "math" : "rw";
}

/** Делит текст по меткам разделов. Текст до первой метки — раздел, выбранный на странице. */
function splitSections(lines: string[], fallback: SectionId): { section: SectionId; lines: string[] }[] {
  const out: { section: SectionId; lines: string[] }[] = [{ section: fallback, lines: [] }];
  for (const line of lines) {
    const s = sectionMarker(line);
    if (s) out.push({ section: s, lines: [] });
    else out[out.length - 1].lines.push(line);
  }
  return out.filter((p, i) => i > 0 || out.length === 1 || p.lines.some((l) => CHOICE_RE.test(l) || TAGS[2][0].test(l)));
}

/** Делит текст по меткам модулей. Текст до первой метки — модуль null. */
function splitModules(lines: string[]): { module: ModuleId | null; lines: string[] }[] {
  const out: { module: ModuleId | null; lines: string[] }[] = [{ module: null, lines: [] }];
  for (const line of lines) {
    const m = moduleMarker(line);
    if (m) out.push({ module: m, lines: [] });
    else out[out.length - 1].lines.push(line);
  }
  // Кусок без вариантов и ответов (заголовок документа перед меткой) — не вопросы
  const meaningful = (c: { lines: string[] }) =>
    c.lines.some((l) => CHOICE_RE.test(l) || INLINE_CHOICES_RE.test(l) || TAGS[2][0].test(l) || KEY_RE.test(l));
  return out.filter((c) => c.lines.some((l) => l.trim()) && (out.length === 1 || meaningful(c)));
}

// ---------------------------------------------------------------------------
// JSON
// ---------------------------------------------------------------------------

type Json = Record<string, unknown>;
const str = (v: unknown) => (typeof v === "string" ? v : typeof v === "number" ? String(v) : "");
const pick = (o: Json, ...keys: string[]) => {
  for (const k of keys) if (o[k] != null) return o[k];
  return undefined;
};

function fromJson(data: unknown, fallback: SectionId): ImportDraft[] | null {
  const list = Array.isArray(data)
    ? data
    : data && typeof data === "object" && Array.isArray((data as Json).questions)
      ? ((data as Json).questions as unknown[])
      : null;
  if (!list) return null;
  return list.map((raw, i) => {
    const o = (raw && typeof raw === "object" ? raw : {}) as Json;
    const section = sectionMarker(`# ${str(pick(o, "section", "раздел"))}`) ?? fallback;
    const rawChoices = pick(o, "choices", "options", "answers", "variants");
    let choices: string[] | null = null;
    if (Array.isArray(rawChoices)) choices = rawChoices.map(str);
    else if (rawChoices && typeof rawChoices === "object") {
      const c = rawChoices as Json;
      choices = LETTERS.map((l) => str(c[l] ?? c[l.toLowerCase()]));
    }
    const answerRaw = pick(o, "answer", "correct", "correct_answer", "correctAnswer", "key");
    // Число при вариантах — неоднозначно (индекс с 0 или с 1?), не угадываем: нужна буква
    const answer = choices && typeof answerRaw === "number" ? "" : splitAnswer(str(answerRaw)).answer;
    const d = str(pick(o, "domain", "тема"));
    const s = str(pick(o, "skill", "навык"));
    const errors: string[] = [];
    const domain = d ? findDomain(d, section) : null;
    const skill = s ? findSkill(s, section) : null;
    if (d && !domain) errors.push(`Тема «${d}» не найдена — выберите вручную`);
    if (s && !skill) errors.push(`Навык «${s}» не найден — выберите вручную`);
    return {
      section,
      n: Number(pick(o, "number", "n", "id")) || i + 1,
      passage: str(pick(o, "passage", "text", "stimulus")).trim(),
      prompt: str(pick(o, "prompt", "question", "stem")).trim(),
      choices: choices && choices.some((c) => c.trim()) ? choices.map((c) => c.trim()) : null,
      answer,
      explanation: str(pick(o, "explanation", "rationale", "solution")).trim(),
      domain,
      skill,
      difficulty: findDifficulty(str(pick(o, "difficulty", "level"))),
      module: moduleMarker(str(pick(o, "module", "модуль"))),
      errors,
    };
  });
}

// ---------------------------------------------------------------------------
// Проверка и точка входа
// ---------------------------------------------------------------------------

function check(d: ImportDraft): ImportDraft {
  const section = d.section;
  const errors = [...d.errors];
  if (!d.prompt) errors.push("Не найден текст вопроса");
  if (d.prompt.length > 2000) errors.push("Вопрос длиннее 2000 символов");
  if (d.passage.length > 6000) errors.push("Текст длиннее 6000 символов");
  if (d.explanation.length > 5000) errors.push("Разбор длиннее 5000 символов");
  if (d.choices) {
    if (d.choices.length !== 4) errors.push(`Найдено вариантов: ${d.choices.length}, нужно 4 (A–D)`);
    else if (d.choices.some((c) => !c)) errors.push("Пустой вариант ответа");
    else if (d.choices.some((c) => c.length > 1000)) errors.push("Вариант длиннее 1000 символов");
    if (!d.answer) errors.push("Не указан правильный ответ (строка «Answer: B»)");
    else if (!["A", "B", "C", "D"].includes(d.answer)) errors.push(`Ответ «${d.answer}» — нужна буква A–D`);
  } else if (section === "rw") {
    errors.push("Нет вариантов A–D (в Reading and Writing они обязательны)");
  } else if (!d.answer) {
    errors.push("Нет вариантов и не указан ответ — для вписываемого ответа нужна строка «Answer: 3/4»");
  } else if (!SPR_PATTERN.test(d.answer) || parseNumeric(d.answer) === null) {
    errors.push(`Ответ «${d.answer}» — для вписываемого ответа нужно число или дробь (до 5 символов)`);
  }
  if (d.skill && d.domain && !DOMAIN_SKILLS[d.domain].includes(d.skill)) {
    errors.push("Навык не из этой темы — выберите заново");
  }
  return { ...d, domain: d.domain ?? (d.skill ? domainOfSkill(d.skill) : null), errors };
}

/** Разбирает вставленный текст (или JSON) в черновики вопросов. */
export function parseImport(input: string, section: SectionId): ImportResult {
  const text = input.replace(/\r\n?/g, "\n").replace(/\u00a0/g, " ").replace(/[\u200b\ufeff]/g, "");
  if (!text.trim()) return { drafts: [], format: "empty", notes: [] };
  const notes: string[] = [];

  const t = text.trim();
  if (t.startsWith("[") || t.startsWith("{")) {
    try {
      const drafts = fromJson(JSON.parse(t), section);
      if (drafts) return { drafts: drafts.map(check), format: "json", notes };
      notes.push("JSON распознан, но в нём нет списка вопросов (нужен массив или { \"questions\": [...] }).");
      return { drafts: [], format: "json", notes };
    } catch {
      notes.push("Похоже на JSON, но в нём ошибка — разбираем как обычный текст.");
    }
  }

  const drafts: ImportDraft[] = [];
  const parts = splitSections(text.split("\n"), section);
  if (parts.length > 1 || parts[0]?.section !== section) {
    notes.push(`Разделы в тексте: ${parts.map((p) => (p.section === "rw" ? "Reading and Writing" : "Math")).join(", ")}.`);
  }
  for (const part of parts) {
    for (const chunk of splitModules(part.lines)) {
      // Нумерация и ключ ответов — свои в каждом модуле
      const { blocks, keyLines } = splitBlocks(chunk.lines);
      const key = parseKey(keyLines);
      if (keyLines.length && key.size) notes.push(`Ключ ответов${chunk.module ? ` (${chunk.module})` : ""}: найдено ${key.size}.`);
      for (const [i, b] of blocks.entries()) {
        const d = parseBlock(b, i, part.section);
        if (!d.answer && key.has(d.n)) d.answer = key.get(d.n)!;
        drafts.push(check({ ...d, section: part.section, module: chunk.module }));
      }
    }
  }
  return { drafts, format: "text", notes };
}

/** Пример для кнопки «Вставить пример». Вопросы-заглушки UniMax, не из материалов College Board. */
export const IMPORT_EXAMPLE: Record<SectionId, string> = {
  rw: `=== BASELINE ===

1.
Many early clockmakers worked alone, building every gear by hand. Their workshops were small, and a single clock could take months to ______.

Which choice completes the text with the most logical and precise word or phrase?
A) finish
B) imagine
C) forget
D) sell
Answer: A
Explanation: По смыслу нужен глагол «завершить»: часы долго делали вручную.
Skill: words
Difficulty: easy

2.
Text 1
Some researchers argue that city parks mainly benefit nearby residents.
Text 2
Others note that parks also attract visitors from across the city.

Based on the texts, how would the author of Text 2 most likely respond to Text 1?
A) By agreeing completely
B) By noting that the benefit extends beyond nearby residents
C) By arguing that parks are unpopular
D) By questioning whether parks exist
Answer: B
Skill: cross-text

=== EASY ===

1.
The library opened a new reading room last spring. Since then, the number of visitors ______ steadily.

Which choice completes the text so that it conforms to the conventions of Standard English?
A) has grown
B) grow
C) growing
D) to grow
Answer: A
Skill: form

=== HARD ===

1.
The committee's report was notably ______: it praised the project's goals while questioning nearly every step of its execution.

Which choice completes the text with the most logical and precise word or phrase?
A) ambivalent
B) enthusiastic
C) brief
D) indifferent
Answer: A
Skill: words
Difficulty: hard`,
  math: `=== BASELINE ===

1. If 3x + 2 = 11, what is the value of x?
A) 1  B) 3  C) 9  D) 13
Answer: B
Explanation: 3x = 9, значит x = 3.
Skill: linear

2. What is the value of 3/4 + 1/2?
Answer: 5/4
Explanation: 3/4 + 2/4 = 5/4.
Skill: expressions
Difficulty: easy

=== EASY ===

1. What is 20% of 50?
A) 5  B) 10  C) 20  D) 25
Answer: B
Skill: percent

=== HARD ===

1. The function f is defined by f(x) = 2x<sup>2</sup> − 8. For what positive value of x does f(x) = 0?
Answer: 2
Skill: quadratics
Difficulty: hard`,
};
