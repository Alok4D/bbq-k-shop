import {
  CATALOG_PRODUCTS,
  type CatalogProduct,
} from "@/app/products/_components/productsData";

export type GlowAiStep = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type SkinTypeOption =
  | "Normal"
  | "Oily"
  | "Dry"
  | "Damaged"
  | "Sensitive"
  | "Combination"
  | "Acne-Prone"
  | "Mature"
  | "Chemically Treated"
  | "Dehydrated";

export type ReactivityOption = "Rarely" | "Sometimes" | "Often";

export type AgeGroupOption =
  | "Under 20"
  | "20 - 29"
  | "30 - 39"
  | "40 - 49"
  | "50 and above";

export type RoutineSizeOption = "essentials" | "full";

export type BudgetOption =
  | "under-1000"
  | "1000-2000"
  | "3000-4000"
  | "no-limit";

export interface GlowAiUserInfo {
  name: string;
  mobile: string;
}

export interface GlowAiAnswers {
  skinType: SkinTypeOption;
  concerns: string[];
  reactivity: ReactivityOption;
  ageGroup: AgeGroupOption;
  routineSize: RoutineSizeOption;
  budget: BudgetOption;
}

export interface RoutineProductMatch {
  product: CatalogProduct;
  skinMatchLabel: string;
  targetsLabel: string;
  savingsLabel: string;
}

export interface RoutineStepGroup {
  id: string;
  title: string;
  scheduleLabel: "Morning & Night" | "Morning" | "Night";
  description: string;
  products: RoutineProductMatch[];
}

export const DEFAULT_GLOW_AI_ANSWERS: GlowAiAnswers = {
  skinType: "Oily",
  concerns: [
    "Acne/Pimples Treatment",
    "Brightening Solution",
    "Dullness & Dehydration Solution",
  ],
  reactivity: "Rarely",
  ageGroup: "20 - 29",
  routineSize: "essentials",
  budget: "under-1000",
};

export const SKIN_TYPE_OPTIONS: {
  value: SkinTypeOption;
  label: string;
  image: string;
}[] = [
  { value: "Normal", label: "Normal", image: "/images/glow-ai/skin-portrait.png" },
  { value: "Oily", label: "Oily", image: "/images/glow-ai/skin-portrait.png" },
  { value: "Dry", label: "Dry", image: "/images/glow-ai/skin-portrait.png" },
  { value: "Damaged", label: "Damaged", image: "/images/glow-ai/skin-portrait.png" },
  { value: "Sensitive", label: "Sensitive", image: "/images/glow-ai/skin-portrait.png" },
  {
    value: "Combination",
    label: "Combination",
    image: "/images/glow-ai/skin-portrait.png",
  },
  {
    value: "Acne-Prone",
    label: "Acne-Prone",
    image: "/images/glow-ai/skin-portrait.png",
  },
  { value: "Mature", label: "Mature", image: "/images/glow-ai/skin-portrait.png" },
  {
    value: "Chemically Treated",
    label: "Chemically Treated",
    image: "/images/glow-ai/skin-portrait.png",
  },
  {
    value: "Dehydrated",
    label: "Dehydrated",
    image: "/images/glow-ai/skin-portrait.png",
  },
];

export const CONCERN_OPTIONS: string[] = [
  "Hydration",
  "Acne/Pimples Treatment",
  "Anti Aging / Wrinkle Care",
  "Blackheads & Whiteheads Care",
  "Brightening Solution",
  "Dark Circles Treatment",
  "Dullness & Dehydration Solution",
  "Large Pores/Scars Solution",
  "Oil & Sebum Control",
  "Pigmentation/Melasma Solution",
  "Redness/Rashes Solution",
  "Barrier Repair & Soothing",
];

export const REACTIVITY_OPTIONS: ReactivityOption[] = [
  "Rarely",
  "Sometimes",
  "Often",
];

export const AGE_GROUP_OPTIONS: AgeGroupOption[] = [
  "Under 20",
  "20 - 29",
  "30 - 39",
  "40 - 49",
  "50 and above",
];

export const ROUTINE_SIZE_OPTIONS: {
  value: RoutineSizeOption;
  label: string;
}[] = [
  { value: "essentials", label: "Just the essentials (4 steps)" },
  { value: "full", label: "Full routine (6 steps)" },
];

export const BUDGET_OPTIONS: {
  value: BudgetOption;
  label: string;
}[] = [
  { value: "under-1000", label: "Under ৳1000" },
  { value: "1000-2000", label: "৳1000 - ৳2000" },
  { value: "3000-4000", label: "৳3000 - ৳4000" },
  { value: "no-limit", label: "No limit" },
];

export function formatBudgetLabel(budget: BudgetOption): string {
  const match = BUDGET_OPTIONS.find((item) => item.value === budget);
  return match ? match.label : "No limit";
}

function getPriceLimit(budget: BudgetOption): { min: number; max: number } {
  switch (budget) {
    case "under-1000":
      return { min: 0, max: 1300 };
    case "1000-2000":
      return { min: 850, max: 2150 };
    case "3000-4000":
      return { min: 1900, max: 4200 };
    case "no-limit":
    default:
      return { min: 0, max: Infinity };
  }
}

interface StepBlueprint {
  id: string;
  title: string;
  scheduleLabel: "Morning & Night" | "Morning" | "Night";
  description: string;
  categories: string[];
  keywords: string[];
}

const STEP_CLEANSE: StepBlueprint = {
  id: "cleanse",
  title: "Cleanse",
  scheduleLabel: "Morning & Night",
  description:
    "Washes away sunscreen, oil and pollution so the rest of the routine can absorb.",
  categories: ["Cleanser"],
  keywords: ["cleanser", "foam", "oil", "wash", "salicylic"],
};

const STEP_TONE: StepBlueprint = {
  id: "tone",
  title: "Tone",
  scheduleLabel: "Morning & Night",
  description:
    "Rebalances skin pH right after cleansing and layers lightweight soothing hydration.",
  categories: ["Toner"],
  keywords: ["toner", "tea tree", "centella", "hydrat"],
};

const STEP_TREAT: StepBlueprint = {
  id: "treat",
  title: "Treat",
  scheduleLabel: "Morning & Night",
  description:
    "Targeted actives that calm breakouts, brighten dullness and even out skin texture.",
  categories: ["Serum", "Toner"],
  keywords: ["serum", "ampoule", "essence", "niacinamide", "vitamin"],
};

const STEP_EYE_CARE: StepBlueprint = {
  id: "eye-care",
  title: "Eye Care",
  scheduleLabel: "Night",
  description:
    "Gently nourishes delicate under-eye skin to soften fine lines and tiredness.",
  categories: ["Eye Cream", "Serum"],
  keywords: ["eye", "retinal", "peptide", "lip", "mask"],
};

const STEP_MOISTURISE: StepBlueprint = {
  id: "moisturise",
  title: "Moisturise",
  scheduleLabel: "Morning & Night",
  description:
    "Seals everything in and keeps your skin barrier from drying out through the day.",
  categories: ["Moisturizer", "Bath & Body Care"],
  keywords: ["cream", "gel", "snail", "moistur", "lotion", "balm"],
};

const STEP_PROTECT: StepBlueprint = {
  id: "protect",
  title: "Protect",
  scheduleLabel: "Morning",
  description:
    "Locks in your daytime routine and shields your skin barrier from UV damage.",
  categories: ["Sunscreen"],
  keywords: ["sun", "spf", "relief", "aqua", "uv"],
};

const ESSENTIALS_STEPS: StepBlueprint[] = [
  STEP_CLEANSE,
  STEP_TREAT,
  STEP_MOISTURISE,
  STEP_PROTECT,
];

const FULL_ROUTINE_STEPS: StepBlueprint[] = [
  STEP_CLEANSE,
  STEP_TONE,
  STEP_TREAT,
  STEP_EYE_CARE,
  STEP_MOISTURISE,
  STEP_PROTECT,
];

function scoreProductForProfile(
  product: CatalogProduct,
  step: StepBlueprint,
  answers: GlowAiAnswers,
): number {
  let score = 0;
  const hay = `${product.title} ${product.brand} ${product.category}`.toLowerCase();

  if (step.categories.includes(product.category)) {
    score += 40;
  }
  for (const kw of step.keywords) {
    if (hay.includes(kw)) {
      score += 8;
    }
  }

  const { min, max } = getPriceLimit(answers.budget);
  if (product.price >= min && product.price <= max) {
    score += 18;
  } else if (product.price <= max + 600) {
    score += 6;
  }

  if (
    answers.skinType === "Oily" ||
    answers.skinType === "Acne-Prone" ||
    answers.skinType === "Combination"
  ) {
    if (
      hay.includes("salicylic") ||
      hay.includes("niacinamide") ||
      hay.includes("tea tree") ||
      hay.includes("centella") ||
      hay.includes("gel") ||
      hay.includes("water")
    ) {
      score += 14;
    }
  }

  if (
    answers.skinType === "Dry" ||
    answers.skinType === "Dehydrated" ||
    answers.skinType === "Damaged" ||
    answers.skinType === "Sensitive"
  ) {
    if (
      hay.includes("snail") ||
      hay.includes("ceramide") ||
      hay.includes("hyaluronic") ||
      hay.includes("centella") ||
      hay.includes("birch") ||
      hay.includes("rice")
    ) {
      score += 14;
    }
  }

  for (const concern of answers.concerns) {
    const lower = concern.toLowerCase();
    if (
      (lower.includes("acne") || lower.includes("oil") || lower.includes("pore")) &&
      (hay.includes("salicylic") || hay.includes("tea tree") || hay.includes("centella"))
    ) {
      score += 10;
    }
    if (
      (lower.includes("bright") || lower.includes("pigment") || lower.includes("dull")) &&
      (hay.includes("niacinamide") ||
        hay.includes("vitamin") ||
        hay.includes("kojic") ||
        hay.includes("turmeric") ||
        hay.includes("yuja") ||
        hay.includes("rice"))
    ) {
      score += 10;
    }
    if (
      (lower.includes("anti") || lower.includes("dark circles")) &&
      (hay.includes("retinal") || hay.includes("snail") || hay.includes("collagen"))
    ) {
      score += 10;
    }
  }

  score += product.rating;
  return score;
}

function buildTargetSummary(answers: GlowAiAnswers, product: CatalogProduct): string {
  const activeConcerns =
    answers.concerns.length > 0
      ? answers.concerns
      : ["hydration", "oil & sebum control"];

  const formatted = activeConcerns.map((c) => c.toLowerCase()).join(", ");
  const hay = product.title.toLowerCase();
  if (hay.includes("sun")) {
    return `Shields UV rays while supporting ${formatted}`;
  }
  return `Targets ${formatted}`;
}

export function buildRoutineRecommendations(
  answers: GlowAiAnswers,
): RoutineStepGroup[] {
  const blueprints: StepBlueprint[] =
    answers.routineSize === "full" ? FULL_ROUTINE_STEPS : ESSENTIALS_STEPS;

  const skinLabel = `Formulated for ${answers.skinType.toLowerCase()} skin`;

  return blueprints.map((step) => {
    const ranked = [...CATALOG_PRODUCTS]
      .sort(
        (a, b) =>
          scoreProductForProfile(b, step, answers) -
          scoreProductForProfile(a, step, answers),
      )
      .slice(0, 3);

    const products: RoutineProductMatch[] = ranked.map((product) => {
      const savings = Math.max(0, product.originalPrice - product.price);
      return {
        product,
        skinMatchLabel: skinLabel,
        targetsLabel: buildTargetSummary(answers, product),
        savingsLabel:
          savings > 0
            ? `On offer — save ৳${savings}`
            : `In stock — ৳${product.price}`,
      };
    });

    return {
      id: step.id,
      title: step.title,
      scheduleLabel: step.scheduleLabel,
      description: step.description,
      products,
    };
  });
}

export const GLOW_AI_TIPS: string[] = [
  "Start one new active at a time (about 3 days apart) so if anything irritates, you know which bottle caused it.",
  "Always patch-test first: a dab behind your ear or on your inner forearm for 24 hours tells you almost everything.",
  "Give a routine 4 to 6 weeks before deciding it isn’t working — actives don’t show overnight, but mild stinging means stop right away.",
];
