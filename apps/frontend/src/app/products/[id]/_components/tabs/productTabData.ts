export interface IngredientItem {
  name: string;
  description: string;
}

export interface HowToUseStep {
  step: number;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface RatingBarItem {
  stars: number;
  percent: number;
}

export interface ProductReviewItem {
  id: string;
  author: string;
  initial: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
}

export const BENEFITS = [
  "Provides intense hydration for dry and chapped skin",
  "Softens and smooths rough texture for a healthy glow",
  "Supports overnight barrier repair and moisture retention",
  "Infused with antioxidants to protect and nourish",
  "Gentle daily K-beauty care for a pleasant routine experience",
];

export const WHY_CHOOSE_LEFT = [
  "Formulated with clinically proven K-beauty actives for antioxidant protection",
  "Deeply nourishes while helping maintain a balanced skin barrier",
  "Dermatologically tested and suitable for all skin types",
];

export const WHY_CHOOSE_RIGHT = [
  "Trusted K-beauty product loved worldwide",
  "100% authentic product imported directly from Korea",
];

export const KEY_INGREDIENTS: IngredientItem[] = [
  {
    name: "Berry Mix Complex™",
    description:
      "Rich in antioxidants that help repair and revitalize dry, dull skin overnight.",
  },
  {
    name: "Murumuru Butter",
    description:
      "Deeply nourishes and moisturizes, keeping skin soft, smooth, and supple.",
  },
  {
    name: "Vitamin C",
    description:
      "Helps brighten dull tone and protects skin against environmental damage.",
  },
  {
    name: "Hyaluronic Acid",
    description:
      "Attracts and locks in moisture for long-lasting, deep hydration.",
  },
  {
    name: "Butylene Glycol",
    description:
      "Helps the formula absorb well into the skin and keeps it hydrated.",
  },
  {
    name: "Caprylic/Capric Triglyceride",
    description:
      "Softens and smooths skin texture while preventing moisture loss.",
  },
];

export const HOW_TO_USE_STEPS: HowToUseStep[] = [
  {
    step: 1,
    title: "Apply as the last step",
    description:
      "Before bed, apply an even layer over cleansed skin as the final step of your nighttime skincare routine.",
  },
  {
    step: 2,
    title: "Leave it on overnight",
    description:
      "Let the Berry Mix Complex™ and nourishing actives work while you sleep.",
  },
  {
    step: 3,
    title: "Rinse in the morning",
    description:
      "Gently rinse or pat clean with lukewarm water for soft, refreshed skin.",
  },
  {
    step: 4,
    title: "Use anytime",
    description:
      "Can also be applied during the day whenever your skin needs extra hydration and barrier comfort.",
  },
];

export const HOW_TO_USE_TIP =
  "Tip: For very dry skin, apply a slightly richer layer at night for deeper overnight repair.";

export function buildFaqItems(productTitle: string): FaqItem[] {
  return [
    {
      question: `Is ${productTitle} suitable for sensitive skin?`,
      answer:
        "Yes. It is dermatologically tested and formulated to be gentle, making it suitable for sensitive skin and all skin types.",
    },
    {
      question: "How often should I use it?",
      answer:
        "You can use it daily in your morning and/or evening skincare routine depending on your skin's hydration needs.",
    },
    {
      question: "Can I use it during the day?",
      answer:
        "Yes! Apply a thin layer during the day and always follow with broad-spectrum sunscreen in your morning routine.",
    },
    {
      question: "Does it leave a sticky residue?",
      answer:
        "No. The lightweight Korean formulation absorbs comfortably without feeling heavy or sticky.",
    },
    {
      question: "Is this product 100% authentic in Bangladesh?",
      answer:
        "Yes. Every product sold on BBQ K Shop is 100% genuine, sourced directly from authorized Korean distributors with fast delivery across Bangladesh.",
    },
  ];
}

export const RATING_BREAKDOWN: RatingBarItem[] = [
  { stars: 5, percent: 82 },
  { stars: 4, percent: 12 },
  { stars: 3, percent: 4 },
  { stars: 2, percent: 1 },
  { stars: 1, percent: 0 },
];

export const PRODUCT_REVIEWS: ProductReviewItem[] = [
  {
    id: "rev-1",
    author: "Nusrat Jahan",
    initial: "N",
    rating: 5,
    date: "12 Nov 2026",
    title: "Skin feels so soft in the morning!",
    comment:
      "My skin was very dry and dull. After using it for just one week, it feels soft, plump, and smooth every morning. Truly authentic Korean quality!",
  },
  {
    id: "rev-2",
    author: "Farhana Akter",
    initial: "F",
    rating: 5,
    date: "08 Nov 2026",
    title: "Lightweight texture and zero irritation",
    comment:
      "I have sensitive combination skin and usually react to rich products, but this absorbed effortlessly and left a healthy dewy glow.",
  },
  {
    id: "rev-3",
    author: "Tasnim Rahman",
    initial: "T",
    rating: 5,
    date: "03 Nov 2026",
    title: "Visible glow within 2 weeks",
    comment:
      "Consistent daily use visibly brightened my uneven tone and kept my skin hydrated throughout air-conditioned office hours.",
  },
  {
    id: "rev-4",
    author: "Sadia Islam",
    initial: "S",
    rating: 5,
    date: "27 Oct 2026",
    title: "Fast Dhaka delivery & genuine packaging",
    comment:
      "Received the parcel within 24 hours in Dhaka with intact seal. Already repurchasing my second bottle from BBQ K Shop.",
  },
  {
    id: "rev-5",
    author: "Maliha Chowdhury",
    initial: "M",
    rating: 5,
    date: "19 Oct 2026",
    title: "Worth every taka!",
    comment:
      "Gentle, hydrating, and layers cleanly under moisturizer and sunscreen without pilling.",
  },
];
