export interface BlogPostRow {
  id: string;
  title: string;
  category: string;
  author: string;
  authorInitials: string;
  status: "Published" | "Draft";
  date: string;
  views: number;
  image: string;
}

export interface BlogCategoryGroup {
  id: string;
  name: string;
  countLabel: string;
  posts: {
    id: string;
    title: string;
    status: "Published" | "Draft";
    date: string;
    image: string;
  }[];
}

export const BLOG_POSTS: BlogPostRow[] = [
  {
    id: "b1",
    title: "ড্যামেজড চুলের যত্নে ২০২৬ সালের সেরা কন্ডিশনার ও সম্পূর্ণ গাইড",
    category: "Hair Care",
    author: "Nusrat Jahan",
    authorInitials: "NJ",
    status: "Published",
    date: "17 May 2026",
    views: 2340,
    image: "/images/articles/article-2.png",
  },
  {
    id: "b2",
    title: "Niacinamide Serum কিভাবে ব্যবহার করবেন? Bangladeshi Skin-এর জন্য গাইড",
    category: "Skin Care",
    author: "Nusrat Jahan",
    authorInitials: "NJ",
    status: "Published",
    date: "13 Apr 2026",
    views: 1875,
    image: "/images/articles/article-1.png",
  },
  {
    id: "b3",
    title: "শীতে ত্বকের যত্ন: Dry Skin-এর জন্য সেরা Moisturizer",
    category: "Skin Care",
    author: "Tanisha Rahman",
    authorInitials: "TR",
    status: "Published",
    date: "28 Nov 2026",
    views: 1240,
    image: "/images/admin/product-thumb.png",
  },
  {
    id: "b4",
    title: "K-Beauty Routine: ৭ ধাপে Glass Skin পাওয়ার উপায়",
    category: "Skin Care",
    author: "Farhana Ahmed",
    authorInitials: "FA",
    status: "Draft",
    date: "2 Dec 2026",
    views: 0,
    image: "/images/categories/make-up.jpg",
  },
  {
    id: "b5",
    title: "চুল পড়া বন্ধে কোন Shampoo সবচেয়ে ভালো?",
    category: "Hair Care",
    author: "Nusrat Jahan",
    authorInitials: "NJ",
    status: "Published",
    date: "15 Nov 2026",
    views: 986,
    image: "/images/articles/article-4.png",
  },
  {
    id: "b6",
    title: "Sunscreen কেন প্রতিদিন জরুরি? সম্পূর্ণ SPF গাইড",
    category: "Skin Care",
    author: "Sharmin Akter",
    authorInitials: "SA",
    status: "Published",
    date: "8 Nov 2026",
    views: 1530,
    image: "/images/articles/article-center.png",
  },
];

export const BLOG_CATEGORY_GROUPS: BlogCategoryGroup[] = [
  {
    id: "hair-care",
    name: "Hair Care",
    countLabel: "12 posts",
    posts: [
      {
        id: "hc1",
        title: "ড্যামেজড চুলের যত্নে ২০২৬ সালের সেরা কন্ডিশনার ও সম্পূর্ণ গাইড",
        status: "Published",
        date: "17 May 2026",
        image: "/images/articles/article-2.png",
      },
      {
        id: "hc2",
        title: "চুল পড়া বন্ধে কোন Shampoo সবচেয়ে ভালো?",
        status: "Published",
        date: "15 Nov 2026",
        image: "/images/articles/article-4.png",
      },
      {
        id: "hc3",
        title: "শুষ্ক চুলের যত্নে Hair Mask ব্যবহারের সঠিক নিয়ম",
        status: "Draft",
        date: "1 Dec 2026",
        image: "/images/articles/article-center.png",
      },
    ],
  },
  {
    id: "skin-care",
    name: "Skin Care",
    countLabel: "18 posts",
    posts: [
      {
        id: "sc1",
        title: "Niacinamide Serum কিভাবে ব্যবহার করবেন? Bangladeshi Skin-এর জন্য গাইড",
        status: "Published",
        date: "13 Apr 2026",
        image: "/images/articles/article-1.png",
      },
      {
        id: "sc2",
        title: "শীতে ত্বকের যত্ন: Dry Skin-এর জন্য সেরা Moisturizer",
        status: "Published",
        date: "28 Nov 2026",
        image: "/images/admin/product-thumb.png",
      },
      {
        id: "sc3",
        title: "K-Beauty Routine: ৭ ধাপে Glass Skin পাওয়ার উপায়",
        status: "Draft",
        date: "2 Dec 2026",
        image: "/images/categories/make-up.jpg",
      },
      {
        id: "sc4",
        title: "Sunscreen কেন প্রতিদিন জরুরি? সম্পূর্ণ SPF গাইড",
        status: "Published",
        date: "8 Nov 2026",
        image: "/images/articles/article-center.png",
      },
    ],
  },
  {
    id: "makeup",
    name: "Makeup",
    countLabel: "6 posts",
    posts: [
      {
        id: "mk1",
        title: "Beginner-দের জন্য সহজ Daily Makeup Routine",
        status: "Published",
        date: "20 Nov 2026",
        image: "/images/categories/make-up.jpg",
      },
      {
        id: "mk2",
        title: "Foundation Shade কিভাবে সঠিকভাবে বাছাই করবেন?",
        status: "Published",
        date: "12 Nov 2026",
        image: "/images/admin/product-thumb.png",
      },
    ],
  },
  {
    id: "bath-body",
    name: "Bath & Body",
    countLabel: "4 posts",
    posts: [
      {
        id: "bb1",
        title: "শীতে Body Lotion কেন জরুরি? সেরা ৫টি Body Lotion",
        status: "Published",
        date: "25 Nov 2026",
        image: "/images/articles/article-4.png",
      },
      {
        id: "bb2",
        title: "Body Scrub ব্যবহারের সঠিক নিয়ম ও উপকারিতা",
        status: "Draft",
        date: "30 Nov 2026",
        image: "/images/articles/article-2.png",
      },
    ],
  },
  {
    id: "mom-baby",
    name: "Mom & Baby",
    countLabel: "3 posts",
    posts: [
      {
        id: "mb1",
        title: "Baby-দের নাজুক ত্বকের যত্নে যা যা করবেন",
        status: "Published",
        date: "18 Nov 2026",
        image: "/images/admin/product-thumb.png",
      },
    ],
  },
  {
    id: "health-wellness",
    name: "Health & Wellness",
    countLabel: "5 posts",
    posts: [
      {
        id: "hw1",
        title: "সুন্দর ত্বকের জন্য প্রতিদিনের Healthy Habit",
        status: "Published",
        date: "22 Nov 2026",
        image: "/images/articles/article-1.png",
      },
      {
        id: "hw2",
        title: "চুল ও ত্বকের জন্য কোন Vitamin সবচেয়ে জরুরি?",
        status: "Published",
        date: "10 Nov 2026",
        image: "/images/articles/article-center.png",
      },
    ],
  },
];

export const BLOG_CATEGORIES_LIST = [
  "All Categories",
  "Hair Care",
  "Skin Care",
  "Makeup",
  "Bath & Body",
  "Mom & Baby",
  "Health & Wellness",
] as const;
