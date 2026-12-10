import "server-only";
import { mcq, spr } from "@/lib/course/build";
import type { Figure } from "@/lib/sat/types";
import { frac, gcd, num, numberChoices, nz, signed, textChoices, type Generator } from "./helpers";

/** Geometry and Trigonometry: площадь и объём, углы и треугольники, прямоугольные треугольники, окружности. */

const NOT_TO_SCALE = "Note: Figure not drawn to scale.";
/** Пифагоровы тройки (без кратных — кратность добавляется отдельно). */
const TRIPLES: [number, number, number][] = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [20, 21, 29],
  [9, 40, 41],
  [12, 35, 37],
];
/** «kπ» без «1π». */
const pi = (k: number) => (k === 1 ? "π" : `${num(k)}π`);

// ───────────────────────────── Area and volume
const avRectangle: Generator = {
  id: "av-rect",
  topic: "area-volume",
  difficulty: "easy",
  make(r, id) {
    const w = r.int(3, 14);
    const l = w + r.int(2, 12);
    const P = 2 * (l + w);
    const thing = r.pick(["garden", "patio", "classroom floor", "poster"]);
    return spr({
      id,
      skill: "area-volume",
      difficulty: "easy",
      passage: `A rectangular ${thing} has a perimeter of ${P} feet. Its length is ${l} feet.`,
      prompt: `What is the area, in square feet, of the ${thing}?`,
      answer: String(l * w),
      value: l * w,
      explanation: `Периметр 2(l + w) = ${P}, значит l + w = ${P / 2} и ширина w = ${P / 2} − ${l} = ${w}. Площадь ${l}·${w} = ${l * w}. Ловушка — умножить периметр на длину.`,
    });
  },
};

const avTriangle: Generator = {
  id: "av-triangle",
  topic: "area-volume",
  difficulty: "easy",
  make(r, id) {
    const b = r.int(4, 18);
    const h = r.int(3, 14);
    const area = (b * h) / 2;
    const fig: Figure = {
      kind: "shape",
      width: 320,
      height: 220,
      points: [
        [30, 190],
        [290, 190],
        [200, 40],
      ],
      segments: [
        [
          [200, 40],
          [200, 190],
        ],
      ],
      labels: [
        { text: String(b), at: [160, 207] },
        { text: String(h), at: [214, 118] },
      ],
      note: NOT_TO_SCALE,
      alt: `Треугольник с основанием ${b} и высотой ${h}, проведённой к основанию.`,
    };
    const { choices, answer } = numberChoices(r, area, [b * h, b + h, (b * h) / 4]);
    return mcq({
      id,
      skill: "area-volume",
      difficulty: "easy",
      figure: fig,
      prompt: "In the triangle shown, the height drawn to the base has the given length. What is the area of the triangle?",
      choices,
      answer,
      explanation: `Площадь треугольника — половина произведения основания на высоту: ½·${b}·${h} = ${num(area)}. Ловушка — забыть ½ (${b * h}).`,
    });
  },
};

const avCylinder: Generator = {
  id: "av-cylinder",
  topic: "area-volume",
  difficulty: "medium",
  make(r, id) {
    const rad = r.int(2, 9);
    const h = r.int(2, 12);
    const askH = r.chance(0.4);
    const k = rad * rad * h;
    if (askH) {
      return spr({
        id,
        skill: "area-volume",
        difficulty: "medium",
        passage: `A right circular cylinder has a volume of ${pi(k)} cubic inches and a radius of ${rad} inches.`,
        prompt: "What is the height, in inches, of the cylinder?",
        answer: String(h),
        value: h,
        explanation: `V = πr<sup>2</sup>h: ${pi(k)} = π·${rad * rad}·h, h = ${k}/${rad * rad} = ${h}.`,
      });
    }
    const { choices, answer } = textChoices(r, pi(k), [pi(2 * rad * h), pi(rad * h), pi(2 * rad * rad * h), pi(rad * rad + h), pi(k + rad), pi(2 * rad + h)]);
    return mcq({
      id,
      skill: "area-volume",
      difficulty: "medium",
      passage: `A right circular cylinder has a radius of ${rad} centimeters and a height of ${h} centimeters.`,
      prompt: "What is the volume, in cubic centimeters, of the cylinder?",
      choices,
      answer,
      explanation: `V = πr<sup>2</sup>h = π·${rad}<sup>2</sup>·${h} = ${pi(k)}. Ловушка — взять 2r вместо r<sup>2</sup>. Формула есть в справочнике SAT.`,
    });
  },
};

const avBox: Generator = {
  id: "av-box",
  topic: "area-volume",
  difficulty: "easy",
  make(r, id) {
    const l = r.int(3, 15);
    const w = r.int(2, 10);
    const h = r.int(2, 12);
    const thing = r.pick(["shipping box", "fish tank", "storage bin", "sandbox"]);
    return spr({
      id,
      skill: "area-volume",
      difficulty: "easy",
      passage: `A ${thing} in the shape of a rectangular prism has a volume of ${l * w * h} cubic inches. Its length is ${l} inches and its width is ${w} inches.`,
      prompt: `What is the height, in inches, of the ${thing}?`,
      answer: String(h),
      value: h,
      explanation: `V = l·w·h: ${l * w * h} = ${l}·${w}·h = ${l * w}h, h = ${h}.`,
    });
  },
};

const avScale: Generator = {
  id: "av-scale",
  topic: "area-volume",
  difficulty: "hard",
  make(r, id) {
    const k = r.pick([2, 3, 4, 5]);
    const solid = r.chance(0.5);
    const shape = solid ? r.pick(["cube", "rectangular prism", "sphere"]) : r.pick(["square", "rectangle", "circle"]);
    const dim = shape === "sphere" || shape === "circle" ? "radius" : shape === "cube" || shape === "square" ? "side length" : "each dimension";
    const factor = solid ? k ** 3 : k ** 2;
    const { choices, answer } = numberChoices(r, factor, [k, solid ? k ** 2 : k ** 3, 3 * k]);
    return mcq({
      id,
      skill: "area-volume",
      difficulty: "hard",
      passage: `${dim === "each dimension" ? "Each dimension" : `The ${dim}`} of a ${shape} is multiplied by ${k} to create a larger ${shape}.`,
      prompt: `The ${solid ? "volume" : "area"} of the larger ${shape} is how many times the ${solid ? "volume" : "area"} of the original ${shape}?`,
      choices,
      answer,
      explanation: `${solid ? "Объём" : "Площадь"} зависит от ${solid ? "куба" : "квадрата"} линейного размера: при увеличении в ${k} раз ${solid ? "объём" : "площадь"} растёт в ${k}<sup>${solid ? 3 : 2}</sup> = ${factor} раз. Ловушка — ответить ${k}.`,
    });
  },
};

const avCone: Generator = {
  id: "av-cone",
  topic: "area-volume",
  difficulty: "medium",
  make(r, id) {
    const rad = r.int(2, 10);
    let h = r.int(2, 15);
    while ((rad * rad * h) % 3 !== 0) h += 1;
    const k = (rad * rad * h) / 3;
    const solid = r.pick(["cone", "sphere"] as const);
    if (solid === "sphere") {
      const R = 3 * r.int(1, 3);
      const ks = (4 * R ** 3) / 3;
      return spr({
        id,
        skill: "area-volume",
        difficulty: "medium",
        passage: `A sphere has a radius of ${R} meters. Its volume is <i>k</i>π cubic meters.`,
        prompt: "What is the value of <i>k</i>?",
        answer: String(ks),
        value: ks,
        explanation: `V = (4/3)πr<sup>3</sup> = (4/3)·π·${R}<sup>3</sup> = (4/3)·${R ** 3}π = ${pi(ks)}, k = ${ks}.`,
      });
    }
    return spr({
      id,
      skill: "area-volume",
      difficulty: "medium",
      passage: `A right circular cone has a radius of ${rad} meters and a height of ${h} meters. Its volume is <i>k</i>π cubic meters.`,
      prompt: "What is the value of <i>k</i>?",
      answer: String(k),
      value: k,
      explanation: `V = (1/3)πr<sup>2</sup>h = (1/3)·π·${rad * rad}·${h} = ${pi(k)}, k = ${k}. Ловушка — забыть 1/3 (получится ${rad * rad * h}).`,
    });
  },
};

// ───────────────────────────── Lines, angles, and triangles
const TRI: [number, number][] = [
  [30, 190],
  [290, 190],
  [150, 40],
];

const laTriangleSum: Generator = {
  id: "la-tri-sum",
  topic: "lines-angles",
  difficulty: "easy",
  make(r, id) {
    const a = r.int(25, 85);
    const b = r.int(25, 150 - a);
    const c = 180 - a - b;
    const fig: Figure = {
      kind: "shape",
      width: 320,
      height: 220,
      points: TRI,
      labels: [
        { text: `${a}°`, at: [62, 178] },
        { text: `${b}°`, at: [256, 178] },
        { text: "x°", at: [150, 66] },
      ],
      note: NOT_TO_SCALE,
      alt: `Треугольник с углами ${a}°, ${b}° и x°.`,
    };
    const { choices, answer } = numberChoices(r, c, [180 - a, 360 - a - b, a + b]);
    return mcq({
      id,
      skill: "triangles",
      difficulty: "easy",
      figure: fig,
      prompt: "In the triangle shown, what is the value of <i>x</i>?",
      choices,
      answer,
      explanation: `Сумма углов треугольника 180°: x = 180 − ${a} − ${b} = ${c}.`,
    });
  },
};

/** Две параллельные прямые и секущая; позиции углов у пересечений. */
const P1: [number, number] = [202, 70];
const P2: [number, number] = [130, 160];
type Pos = "tr" | "tl" | "bl" | "br";
const OFF: Record<Pos, [number, number]> = { tr: [26, -14], tl: [-28, -14], bl: [-28, 15], br: [26, 15] };
const ACUTE: Pos[] = ["tr", "bl"];

const laParallel: Generator = {
  id: "la-parallel",
  topic: "lines-angles",
  difficulty: "medium",
  make(r, id) {
    const acute = r.int(35, 80);
    const p1 = r.pick(["tr", "tl", "bl", "br"] as Pos[]);
    const p2 = r.pick(["tr", "tl", "bl", "br"] as Pos[]);
    const val = (p: Pos) => (ACUTE.includes(p) ? acute : 180 - acute);
    const given = val(p1);
    const ans = val(p2);
    const at = (pt: [number, number], p: Pos): [number, number] => [pt[0] + OFF[p][0], pt[1] + OFF[p][1]];
    const fig: Figure = {
      kind: "shape",
      width: 320,
      height: 230,
      points: [],
      segments: [
        [
          [20, 70],
          [300, 70],
        ],
        [
          [20, 160],
          [300, 160],
        ],
        [
          [82, 220],
          [250, 10],
        ],
      ],
      labels: [
        { text: `${given}°`, at: at(P1, p1) },
        { text: "x°", at: at(P2, p2) },
        { text: "ℓ", at: [308, 62] },
        { text: "m", at: [308, 152] },
      ],
      note: NOT_TO_SCALE,
      alt: `Параллельные прямые ℓ и m пересечены секущей. У верхнего пересечения отмечен угол ${given}°, у нижнего — угол x°.`,
    };
    const { choices, answer } = numberChoices(r, ans, [180 - ans, 90 - (ans % 90) || 45, ans / 2]);
    return mcq({
      id,
      skill: "triangles",
      difficulty: "medium",
      passage: "In the figure, line <i>ℓ</i> is parallel to line <i>m</i>.",
      figure: fig,
      prompt: "What is the value of <i>x</i>?",
      choices,
      answer,
      explanation: `При параллельных прямых и секущей все острые углы равны между собой, а все тупые тоже; острый и тупой в сумме дают 180°. Угол ${given}° ${given < 90 ? "острый" : "тупой"}, угол x — ${ans < 90 ? "острый" : "тупой"}, поэтому x = ${given === ans ? given : `180 − ${given} = ${ans}`}.`,
    });
  },
};

const laIsosceles: Generator = {
  id: "la-isosceles",
  topic: "lines-angles",
  difficulty: "medium",
  make(r, id) {
    const askBase = r.chance(0.5);
    const base = r.int(25, 80);
    const vertex = 180 - 2 * base;
    if (vertex <= 0) return laTriangleSum.make(r, id);
    const ans = askBase ? base : vertex;
    const { choices, answer } = numberChoices(r, ans, askBase ? [180 - vertex, vertex, (180 - vertex) / 3] : [180 - base, 180 - base * 3, base]);
    return mcq({
      id,
      skill: "triangles",
      difficulty: "medium",
      passage: askBase
        ? `In isosceles triangle <i>ABC</i>, <i>AB</i> = <i>AC</i> and the measure of angle <i>A</i> is ${vertex}°.`
        : `In isosceles triangle <i>ABC</i>, <i>AB</i> = <i>AC</i> and the measure of angle <i>B</i> is ${base}°.`,
      prompt: askBase ? "What is the measure, in degrees, of angle <i>B</i>?" : "What is the measure, in degrees, of angle <i>A</i>?",
      choices,
      answer,
      explanation: `AB = AC, значит углы при основании B и C равны. ${askBase ? `B = C = (180 − ${vertex})/2 = ${base}.` : `A = 180 − 2·${base} = ${vertex}.`}`,
    });
  },
};

const laExterior: Generator = {
  id: "la-exterior",
  topic: "lines-angles",
  difficulty: "medium",
  make(r, id) {
    const a = r.int(25, 75);
    const b = r.int(25, 75);
    const ext = a + b;
    return spr({
      id,
      skill: "triangles",
      difficulty: "medium",
      passage: `In triangle <i>PQR</i>, the measure of angle <i>P</i> is ${a}° and the measure of angle <i>Q</i> is ${b}°. Side <i>QR</i> is extended past <i>R</i> to point <i>S</i>.`,
      prompt: "What is the measure, in degrees, of angle <i>PRS</i>?",
      answer: String(ext),
      value: ext,
      explanation: `Внешний угол треугольника равен сумме двух внутренних, не смежных с ним: ${a} + ${b} = ${ext}. (Внутренний угол R = ${180 - ext}, а смежный с ним 180 − ${180 - ext} = ${ext}.)`,
    });
  },
};

const laVertical: Generator = {
  id: "la-vertical",
  topic: "lines-angles",
  difficulty: "medium",
  make(r, id) {
    const x = r.int(5, 25);
    const vertical = r.chance(0.5);
    const a = r.int(2, 5);
    let c = r.int(2, 6);
    if (c === a) c += 1;
    const total = vertical ? null : 180;
    // vertical: a·x + b = c·x + d ; linear pair: (a·x + b) + (c·x + d) = 180
    const b = r.int(-10, 30);
    const d = vertical ? a * x + b - c * x : 180 - (a * x + b) - c * x;
    if (a * x + b <= 0 || c * x + d <= 0 || a * x + b >= 180) return laTriangleSum.make(r, id);
    const ex = (k: number, m: number) => `(${k}<i>x</i> ${signed(m)})°`.replace(" + 0)", ")");
    return spr({
      id,
      skill: "triangles",
      difficulty: "medium",
      passage: vertical
        ? `Two lines intersect. The measures of a pair of vertical angles formed by the lines are ${ex(a, b)} and ${ex(c, d)}.`
        : `Two angles form a linear pair. Their measures are ${ex(a, b)} and ${ex(c, d)}.`,
      prompt: "What is the value of <i>x</i>?",
      answer: String(x),
      value: x,
      explanation: vertical
        ? `Вертикальные углы равны: ${a}x ${signed(b)} = ${c}x ${signed(d)}, откуда x = ${x}.`
        : `Смежные углы в сумме дают ${total}°: ${a + c}x ${signed(b + d)} = 180, x = ${x}.`,
    });
  },
};

const laSimilar: Generator = {
  id: "la-similar",
  topic: "lines-angles",
  difficulty: "medium",
  make(r, id) {
    const p = r.int(2, 5);
    const q = r.int(p + 1, 9);
    const g = gcd(p, q);
    const [sp, sq] = [p / g, q / g];
    const ab = sp * r.int(1, 4);
    const bc = sp * r.int(1, 5) + (r.chance(0.5) ? 0 : sp);
    const de = (ab * sq) / sp;
    const ef = (bc * sq) / sp;
    return spr({
      id,
      skill: "triangles",
      difficulty: "medium",
      passage: `Triangle <i>ABC</i> is similar to triangle <i>DEF</i>, where <i>A</i>, <i>B</i>, and <i>C</i> correspond to <i>D</i>, <i>E</i>, and <i>F</i>, respectively. <i>AB</i> = ${ab}, <i>DE</i> = ${de}, and <i>BC</i> = ${bc}.`,
      prompt: "What is the length of <i>EF</i>?",
      answer: String(ef),
      value: ef,
      explanation: `У подобных треугольников стороны пропорциональны: коэффициент DE/AB = ${de}/${ab} = ${frac(de, ab)}. EF = BC·${frac(de, ab)} = ${bc}·${frac(de, ab)} = ${num(ef)}.`,
    });
  },
};

// ───────────────────────────── Right triangles and trigonometry
const RT: [number, number][] = [
  [40, 190],
  [280, 190],
  [40, 50],
];

const rtPythag: Generator = {
  id: "rt-pythag",
  topic: "right-triangles",
  difficulty: "easy",
  make(r, id) {
    if (r.chance(0.35)) {
      // Не тройка: гипотенуза — корень
      const a = r.int(1, 9);
      let b = r.int(2, 9);
      const sq = a * a + b * b;
      if (Number.isInteger(Math.sqrt(sq))) b += 1;
      const s2 = a * a + b * b;
      const root = (n: number) => `√${n}`;
      const { choices, answer } = textChoices(r, root(s2), [String(a + b), root(Math.abs(b * b - a * a) || 3), root(a + b), String(s2), root(s2 + 2 * a * b)]);
      return mcq({
        id,
        skill: "triangles",
        difficulty: "medium",
        passage: `A right triangle has legs of lengths ${a} and ${b}.`,
        prompt: "What is the length of the hypotenuse of the triangle?",
        choices,
        answer,
        explanation: `c<sup>2</sup> = ${a}<sup>2</sup> + ${b}<sup>2</sup> = ${a * a} + ${b * b} = ${s2}, c = √${s2}. Корень не извлекается нацело — так и оставляем. Ловушка — сложить катеты (${a + b}).`,
      });
    }
    const [a0, b0, c0] = r.pick(TRIPLES);
    const k = r.pick([1, 1, 2, 3, 4]);
    const [a, b, c] = [a0 * k, b0 * k, c0 * k];
    if (c > 80) return rtPythag.make(r, id);
    const askHyp = r.chance(0.5);
    const fig: Figure = {
      kind: "shape",
      width: 320,
      height: 220,
      points: RT,
      rightAngle: 0,
      labels: [
        { text: askHyp ? String(b) : String(b), at: [160, 207] },
        { text: askHyp ? String(a) : "x", at: [24, 120] },
        { text: askHyp ? "x" : String(c), at: [172, 108] },
      ],
      note: NOT_TO_SCALE,
      alt: askHyp ? `Прямоугольный треугольник с катетами ${a} и ${b}, гипотенуза x.` : `Прямоугольный треугольник с катетом ${b}, гипотенузой ${c} и катетом x.`,
    };
    const ans = askHyp ? c : a;
    return spr({
      id,
      skill: "triangles",
      difficulty: "easy",
      figure: fig,
      prompt: "In the right triangle shown, what is the value of <i>x</i>?",
      answer: String(ans),
      value: ans,
      explanation: askHyp
        ? `По теореме Пифагора: x<sup>2</sup> = ${a}<sup>2</sup> + ${b}<sup>2</sup> = ${a * a + b * b}, x = ${c}.`
        : `x — катет: x<sup>2</sup> = ${c}<sup>2</sup> − ${b}<sup>2</sup> = ${c * c - b * b}, x = ${a}. Гипотенуза — сторона против прямого угла, она самая длинная.`,
    });
  },
};

const rtTrig: Generator = {
  id: "rt-trig",
  topic: "right-triangles",
  difficulty: "medium",
  make(r, id) {
    const [a, b, c] = r.pick(TRIPLES);
    const fn = r.pick(["sin", "cos", "tan"] as const);
    // Угол A — в вершине (280,190): противолежащий катет — вертикальный (a), прилежащий — горизонтальный (b)
    const val = { sin: frac(a, c), cos: frac(b, c), tan: frac(a, b) };
    const fig: Figure = {
      kind: "shape",
      width: 320,
      height: 220,
      points: RT,
      rightAngle: 0,
      labels: [
        { text: "C", at: [26, 204] },
        { text: "A", at: [294, 204] },
        { text: "B", at: [28, 40] },
        { text: String(b), at: [160, 207] },
        { text: String(a), at: [24, 120] },
        { text: String(c), at: [172, 108] },
      ],
      note: NOT_TO_SCALE,
      alt: `Прямоугольный треугольник ABC с прямым углом C; AC = ${b}, BC = ${a}, AB = ${c}.`,
    };
    const { choices, answer } = textChoices(r, val[fn], [frac(b, a), frac(c, a), frac(c, b), ...Object.values(val)].filter((v) => v !== val[fn]));
    return mcq({
      id,
      skill: "triangles",
      difficulty: "medium",
      figure: fig,
      prompt: `In right triangle <i>ABC</i> shown, what is the value of ${fn}(<i>A</i>)?`,
      choices,
      answer,
      explanation: `Для угла A: противолежащий катет BC = ${a}, прилежащий AC = ${b}, гипотенуза AB = ${c}. ${fn === "sin" ? `sin = противолежащий/гипотенуза = ${val.sin}` : fn === "cos" ? `cos = прилежащий/гипотенуза = ${val.cos}` : `tan = противолежащий/прилежащий = ${val.tan}`}. (SOH-CAH-TOA.)`,
    });
  },
};

const rtSpecial: Generator = {
  id: "rt-special",
  topic: "right-triangles",
  difficulty: "hard",
  make(r, id) {
    const kind = r.pick(["30", "45"] as const);
    const s = r.int(2, 12);
    if (kind === "45") {
      const askLeg = r.chance(0.5);
      const correct = askLeg ? String(s) : `${s}√2`;
      const { choices, answer } = textChoices(r, correct, askLeg ? [`${s}√2`, `${num(s / 2)}`, `${s * 2}`, `${s}√3`] : [`${s}`, `${s * 2}`, `${s}√3`, `${s * 2}√2`]);
      return mcq({
        id,
        skill: "triangles",
        difficulty: "hard",
        passage: askLeg
          ? `In a right triangle with two 45° angles, the hypotenuse has length ${s}√2.`
          : `In a right triangle with two 45° angles, each leg has length ${s}.`,
        prompt: askLeg ? "What is the length of each leg?" : "What is the length of the hypotenuse?",
        choices,
        answer,
        explanation: `Треугольник 45-45-90: катеты равны, гипотенуза в √2 раз длиннее катета. ${askLeg ? `Катет = ${s}√2/√2 = ${s}.` : `Гипотенуза = ${s}√2.`} Эти соотношения есть в справочнике SAT.`,
      });
    }
    const which = r.pick(["long", "hyp"] as const);
    const correct = which === "long" ? `${s}√3` : `${2 * s}`;
    const { choices, answer } = textChoices(r, correct, which === "long" ? [`${2 * s}`, `${s}√2`, `${2 * s}√3`, `${s}`] : [`${s}√3`, `${s}√2`, `${3 * s}`, `${2 * s}√3`]);
    return mcq({
      id,
      skill: "triangles",
      difficulty: "hard",
      passage: `In a right triangle, one angle measures 30°. The side opposite the 30° angle has length ${s}.`,
      prompt: which === "long" ? "What is the length of the side opposite the 60° angle?" : "What is the length of the hypotenuse?",
      choices,
      answer,
      explanation: `Треугольник 30-60-90: стороны относятся как x : x√3 : 2x, где x — против угла 30°. x = ${s}, поэтому ${which === "long" ? `против 60° — ${s}√3` : `гипотенуза — ${2 * s}`}.`,
    });
  },
};

const rtComplement: Generator = {
  id: "rt-complement",
  topic: "right-triangles",
  difficulty: "medium",
  make(r, id) {
    const a = r.int(12, 78);
    const k = r.int(2, 9);
    // sin(a°) = cos((x + k)°) → x + k = 90 − a
    const x = 90 - a - k;
    if (x <= 0) return rtComplement.make(r, id);
    const fn = r.chance(0.5) ? ["sin", "cos"] : ["cos", "sin"];
    return spr({
      id,
      skill: "triangles",
      difficulty: "medium",
      passage: `${fn[0]}(${a}°) = ${fn[1]}((<i>x</i> + ${k})°)`,
      prompt: "In the given equation, 0 < <i>x</i> < 90. What is the value of <i>x</i>?",
      answer: String(x),
      value: x,
      explanation: `sin одного острого угла равен cos другого, если углы в сумме дают 90°: ${a} + (x + ${k}) = 90, x = ${x}.`,
    });
  },
};

const rtLadder: Generator = {
  id: "rt-ladder",
  topic: "right-triangles",
  difficulty: "medium",
  make(r, id) {
    const [t0, t1, c0] = r.pick(TRIPLES);
    const k = r.pick([1, 2, 3, 4]);
    const [l0, l1] = r.chance(0.5) ? [t0, t1] : [t1, t0];
    const [a, b, c] = [l0 * k, l1 * k, c0 * k];
    if (c > 90) return rtLadder.make(r, id);
    const ctx = r.pick([
      { s: `A ${c}-foot ladder leans against a vertical wall. The bottom of the ladder is ${a} feet from the base of the wall.`, q: "How high, in feet, up the wall does the top of the ladder reach?" },
      { s: `A ${c}-meter rope is stretched from the top of a vertical pole to a stake in the ground ${a} meters from the base of the pole.`, q: "What is the height, in meters, of the pole?" },
      { s: `A rectangular park is ${a} meters wide. A straight path crosses the park diagonally from one corner to the opposite corner and is ${c} meters long.`, q: "What is the length, in meters, of the park?" },
      { s: `A kite string is ${c} feet long and is pulled tight. The kite is directly above a point on the ground ${a} feet from the person holding the string. (Ignore the person's height.)`, q: "How high, in feet, is the kite?" },
    ]);
    return spr({
      id,
      skill: "triangles",
      difficulty: "medium",
      passage: ctx.s,
      prompt: ctx.q,
      answer: String(b),
      value: b,
      explanation: `Стена (столб) и земля образуют прямой угол, ${c} — гипотенуза: h<sup>2</sup> = ${c}<sup>2</sup> − ${a}<sup>2</sup> = ${c * c - a * a}, h = ${b}.`,
    });
  },
};

// ───────────────────────────── Circles
const ciArea: Generator = {
  id: "ci-area",
  topic: "circles",
  difficulty: "easy",
  make(r, id) {
    const rad = r.int(2, 15);
    const kind = r.pick(["area", "circ", "fromCirc"] as const);
    if (kind === "fromCirc") {
      return spr({
        id,
        skill: "circles",
        difficulty: "medium",
        passage: `A circle has a circumference of ${pi(2 * rad)} centimeters. The area of the circle is <i>k</i>π square centimeters.`,
        prompt: "What is the value of <i>k</i>?",
        answer: String(rad * rad),
        value: rad * rad,
        explanation: `C = 2πr = ${pi(2 * rad)}, значит r = ${rad}. Площадь πr<sup>2</sup> = ${pi(rad * rad)}, k = ${rad * rad}.`,
      });
    }
    const area = kind === "area";
    const { choices, answer } = textChoices(r, pi(area ? rad * rad : 2 * rad), area ? [pi(2 * rad), pi(4 * rad * rad), pi(rad), pi(2 * rad * rad)] : [pi(rad * rad), pi(rad), pi(4 * rad), pi(rad * 2 + 1)]);
    return mcq({
      id,
      skill: "circles",
      difficulty: "easy",
      passage: `A circle has a ${r.chance(0.5) ? `radius of ${rad}` : `diameter of ${2 * rad}`} inches.`,
      prompt: `What is the ${area ? "area, in square inches," : "circumference, in inches,"} of the circle?`,
      choices,
      answer,
      explanation: `Радиус ${rad} (диаметр — вдвое больше). ${area ? `Площадь πr<sup>2</sup> = π·${rad * rad} = ${pi(rad * rad)}.` : `Длина окружности 2πr = ${pi(2 * rad)}.`} Ловушка — подставить диаметр вместо радиуса.`,
    });
  },
};

const ciEquation: Generator = {
  id: "ci-equation",
  topic: "circles",
  difficulty: "medium",
  make(r, id) {
    const h = nz(r, -8, 8);
    const k = nz(r, -8, 8);
    const rad = r.int(2, 9);
    const term = (v: string, c: number) => `(${v} ${signed(-c)})<sup>2</sup>`;
    const eq = `${term("x", h)} + ${term("y", k)} = ${rad * rad}`;
    const ask = r.pick(["center", "radius"] as const);
    if (ask === "radius") {
      return spr({
        id,
        skill: "circles",
        difficulty: "easy",
        passage: eq,
        prompt: "The given equation represents a circle in the <i>xy</i>-plane. What is the radius of the circle?",
        answer: String(rad),
        value: rad,
        explanation: `Уравнение окружности (x − h)<sup>2</sup> + (y − k)<sup>2</sup> = r<sup>2</sup>. Здесь r<sup>2</sup> = ${rad * rad}, r = ${rad}. Ловушка — ответить ${rad * rad}.`,
      });
    }
    const pt = (x: number, y: number) => `(${num(x)}, ${num(y)})`;
    const { choices, answer } = textChoices(r, pt(h, k), [pt(-h, -k), pt(h, -k), pt(-h, k), pt(k, h)]);
    return mcq({
      id,
      skill: "circles",
      difficulty: "medium",
      passage: eq,
      prompt: "The given equation represents a circle in the <i>xy</i>-plane. What are the coordinates of the center of the circle?",
      choices,
      answer,
      explanation: `В форме (x − h)<sup>2</sup> + (y − k)<sup>2</sup> центр — (h, k). Знаки в скобках противоположны координатам: центр ${pt(h, k)}.`,
    });
  },
};

const ciArcSector: Generator = {
  id: "ci-arc",
  topic: "circles",
  difficulty: "hard",
  make(r, id) {
    const deg = r.pick([20, 24, 30, 36, 40, 45, 60, 72, 80, 90, 100, 108, 120, 135, 150, 160, 200, 240, 270, 300]);
    const rad = r.int(2, 20);
    const sector = r.chance(0.5);
    const kNum = sector ? deg * rad * rad : 2 * deg * rad;
    const k = kNum / 360;
    if (!Number.isInteger(k * 4) || String(k).length > 5) return ciArcSector.make(r, id);
    return spr({
      id,
      skill: "circles",
      difficulty: "hard",
      passage: `A circle has a radius of ${rad} units. A central angle of the circle measures ${deg}°. The ${sector ? "area of the sector" : "length of the arc"} intercepted by this angle is <i>k</i>π ${sector ? "square units" : "units"}.`,
      prompt: "What is the value of <i>k</i>?",
      answer: String(k),
      value: k,
      explanation: `Доля окружности: ${deg}/360 = ${frac(deg, 360)}. ${sector ? `Площадь сектора = ${frac(deg, 360)}·π·${rad}<sup>2</sup> = ${pi(k)}.` : `Длина дуги = ${frac(deg, 360)}·2π·${rad} = ${pi(k)}.`} k = ${num(k)}.`,
    });
  },
};

const ciRadians: Generator = {
  id: "ci-radians",
  topic: "circles",
  difficulty: "medium",
  make(r, id) {
    const deg = r.pick([30, 45, 60, 90, 120, 135, 150, 210, 240, 270, 300, 315]);
    const g = gcd(deg, 180);
    const asFrac = (p: number, q: number) => {
      const gg = gcd(p, q);
      const [a, b] = [p / gg, q / gg];
      return b === 1 ? pi(a) : `<frac>${a === 1 ? "" : a}π|${b}</frac>`;
    };
    const correct = asFrac(deg / g, 180 / g);
    const { choices, answer } = textChoices(r, correct, [asFrac(deg, 360), asFrac(180, deg), asFrac(deg, 90), asFrac(deg + 90, 180)]);
    return mcq({
      id,
      skill: "circles",
      difficulty: "medium",
      prompt: `What is the measure of an angle of ${deg}° in radians?`,
      choices,
      answer,
      explanation: `180° = π радиан, поэтому ${deg}° = ${deg}/180 · π = ${correct}.`,
    });
  },
};

const ciTangent: Generator = {
  id: "ci-tangent",
  topic: "circles",
  difficulty: "hard",
  make(r, id) {
    const [a0, b0, c0] = r.pick(TRIPLES);
    const k = r.pick([1, 2, 3]);
    const swap = r.chance(0.5);
    const [rad, t, d] = [(swap ? b0 : a0) * k, (swap ? a0 : b0) * k, c0 * k];
    const ask = r.pick(["OP", "PT", "OT"] as const);
    if (d > 60) return ciTangent.make(r, id);
    const fig: Figure = {
      kind: "shape",
      width: 320,
      height: 220,
      points: [
        [110, 120],
        [110, 40],
        [290, 40],
      ],
      rightAngle: 1,
      circles: [{ c: [110, 120], r: 80 }],
      dots: [[110, 120]],
      labels: [
        { text: "O", at: [96, 132] },
        { text: "T", at: [98, 28] },
        { text: "P", at: [302, 40] },
        { text: ask === "OT" ? "?" : String(rad), at: [96, 80] },
        { text: ask === "PT" ? "?" : String(t), at: [200, 26] },
        ...(ask === "OP" ? [] : [{ text: String(d), at: [214, 92] as [number, number] }]),
      ],
      note: NOT_TO_SCALE,
      alt: `Окружность с центром O и радиусом OT = ${rad}. Прямая PT касается окружности в точке T, PT = ${t}.`,
    };
    return spr({
      id,
      skill: "circles",
      difficulty: "hard",
      passage: `In the figure, line <i>PT</i> is tangent to the circle with center <i>O</i> at point <i>T</i>. ${ask === "OP" ? `<i>OT</i> = ${rad} and <i>PT</i> = ${t}.` : ask === "PT" ? `<i>OT</i> = ${rad} and <i>OP</i> = ${d}.` : `<i>PT</i> = ${t} and <i>OP</i> = ${d}.`}`,
      figure: fig,
      prompt: ask === "OT" ? "What is the radius of the circle?" : `What is the length of <i>${ask}</i>?`,
      answer: String(ask === "OP" ? d : ask === "PT" ? t : rad),
      value: ask === "OP" ? d : ask === "PT" ? t : rad,
      explanation: `Радиус, проведённый в точку касания, перпендикулярен касательной: угол OTP = 90°, OP — гипотенуза. ${ask === "OP" ? `OP<sup>2</sup> = ${rad}<sup>2</sup> + ${t}<sup>2</sup> = ${d * d}, OP = ${d}.` : ask === "PT" ? `PT<sup>2</sup> = ${d}<sup>2</sup> − ${rad}<sup>2</sup> = ${t * t}, PT = ${t}.` : `OT<sup>2</sup> = ${d}<sup>2</sup> − ${t}<sup>2</sup> = ${rad * rad}, OT = ${rad}.`}`,
    });
  },
};

const ciInscribed: Generator = {
  id: "ci-inscribed",
  topic: "circles",
  difficulty: "medium",
  make(r, id) {
    const central = 2 * r.int(20, 85);
    const askInscribed = r.chance(0.5);
    const ans = askInscribed ? central / 2 : central;
    const { choices, answer } = numberChoices(r, ans, askInscribed ? [central, 180 - central / 2, 180 - central] : [central / 2, 360 - central, 180 - central / 2]);
    return mcq({
      id,
      skill: "circles",
      difficulty: "medium",
      passage: askInscribed
        ? `Points <i>A</i>, <i>B</i>, and <i>C</i> lie on a circle with center <i>O</i>. The measure of central angle <i>AOB</i> is ${central}°, and point <i>C</i> is not on minor arc <i>AB</i>.`
        : `Points <i>A</i>, <i>B</i>, and <i>C</i> lie on a circle with center <i>O</i>. The measure of inscribed angle <i>ACB</i> is ${central / 2}°, and point <i>C</i> is not on minor arc <i>AB</i>.`,
      prompt: askInscribed ? "What is the measure, in degrees, of angle <i>ACB</i>?" : "What is the measure, in degrees, of central angle <i>AOB</i>?",
      choices,
      answer,
      explanation: `Вписанный угол, опирающийся на ту же дугу, вдвое меньше центрального: ${askInscribed ? `${central}/2 = ${central / 2}` : `${central / 2}·2 = ${central}`}.`,
    });
  },
};


const laPolygon: Generator = {
  id: "la-polygon",
  topic: "lines-angles",
  difficulty: "hard",
  make(r, id) {
    const n = r.pick([5, 6, 8, 9, 10, 12, 15, 18, 20]);
    const interior = ((n - 2) * 180) / n;
    const askN = r.chance(0.4);
    if (askN) {
      return spr({
        id,
        skill: "triangles",
        difficulty: "hard",
        passage: `Each interior angle of a regular polygon measures ${num(interior)}°.`,
        prompt: "How many sides does the polygon have?",
        answer: String(n),
        value: n,
        explanation: `Внешний угол правильного многоугольника 180 − ${num(interior)} = ${num(180 - interior)}°, а сумма внешних углов всегда 360°. Сторон: 360/${num(180 - interior)} = ${n}.`,
      });
    }
    const { choices, answer } = numberChoices(r, interior, [(n - 2) * 180, 360 / n, (180 * (n - 1)) / n]);
    return mcq({
      id,
      skill: "triangles",
      difficulty: "hard",
      passage: `A regular polygon has ${n} sides.`,
      prompt: "What is the measure, in degrees, of each interior angle of the polygon?",
      choices,
      answer,
      explanation: `Сумма внутренних углов (n − 2)·180 = ${n - 2}·180 = ${(n - 2) * 180}°. У правильного многоугольника углы равны: ${(n - 2) * 180}/${n} = ${num(interior)}°. Ловушка — дать сумму или внешний угол (${num(360 / n)}°).`,
    });
  },
};

export const GEOMETRY: Generator[] = [
  laPolygon,
  avRectangle,
  avTriangle,
  avCylinder,
  avBox,
  avScale,
  avCone,
  laTriangleSum,
  laParallel,
  laIsosceles,
  laExterior,
  laVertical,
  laSimilar,
  rtPythag,
  rtTrig,
  rtSpecial,
  rtComplement,
  rtLadder,
  ciArea,
  ciEquation,
  ciArcSector,
  ciRadians,
  ciTangent,
  ciInscribed,
];
