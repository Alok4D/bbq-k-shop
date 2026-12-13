export interface BlogPost {
  slug: string;
  category: string;
  title: string;
  author: string;
  authorInitial: string;
  date: string;
  heroImage: string;
  thumbImage: string;
  summary: string;
  excerpt: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "damaged-hair-conditioner-guide",
    category: "Hair Care",
    title: "ড্যামেজড চুলের যত্নে ২০২৬ সালের সেরা কন্ডিশনার ও সম্পূর্ণ গাইড",
    author: "Nusrat Jahan",
    authorInitial: "N",
    date: "5/17/2026",
    heroImage: "/images/blogs/blog-hero.png",
    thumbImage: "/images/blogs/related-thumb.png",
    summary:
      "এই ব্লগটি মূলত শুষ্ক ও ড্যামেজড চুলের যত্নে সেরা কন্ডিশনার নির্বাচন এবং সঠিক ব্যবহারের গাইড নিয়ে লেখা হয়েছে। বাংলাদেশের আবহাওয়া, ধুলাবালি, দূষণ ও হিট স্টাইলিংয়ের কারণে চুল সহজেই ক্ষতিগ্রস্ত হয়, তাই এখানে বিভিন্ন ধরনের কন্ডিশনার যেমন Deep Moisturizing, Keratin Repair, Argan Oil এবং Coconut Oil ভিত্তিক প্রোডাক্টের উপকারিতা বিস্তারিতভাবে আলোচনা করা হয়েছে। পাশাপাশি প্রতিটি কন্ডিশনারের কার্যকারিতা, উপকারিতা এবং উদাহরণ প্রোডাক্ট উল্লেখ করা হয়েছে। এছাড়াও কন্ডিশনার ব্যবহারের সঠিক নিয়ম, চুল ক্ষতির কারণ এবং বাংলাদেশে সঠিক প্রোডাক্ট কেনার গাইডও দেওয়া হয়েছে — যা পাঠকের জন্য একটি সম্পূর্ণ হেয়ার কেয়ার সলিউশন প্রদান করে।",
    excerpt:
      "শুষ্ক ও ড্যামেজড চুলের যত্নে ২০২৬ সালের সেরা কন্ডিশনার, ব্যবহারের সঠিক নিয়ম এবং বাংলাদেশে কেনার সম্পূর্ণ গাইড।",
  },
  {
    slug: "how-to-use-niacinamide-serum",
    category: "Skin Care",
    title: "Niacinamide Serum কীভাবে ব্যবহার করবেন? Bangladeshi Skin Guide",
    author: "Nusrat Jahan",
    authorInitial: "N",
    date: "4/13/2026",
    heroImage: "/images/articles/article-1.png",
    thumbImage: "/images/blogs/related-thumb.png",
    summary:
      "Niacinamide হলো কোরিয়ান স্কিনকেয়ারের অন্যতম জনপ্রিয় ও নিরাপদ একটি উপাদান। এটি ত্বকের অতিরিক্ত তেল নিয়ন্ত্রণ করে, ওপেন পোরস কমাতে সাহায্য করে এবং ডার্ক স্পট ও একনে মার্কস হালকা করে।",
    excerpt:
      "সঠিক নিয়মে Niacinamide Serum ব্যবহার করলে ত্বকের উজ্জ্বলতা ও স্কিন ব্যারিয়ার দ্রুত উন্নত হয়।",
  },
  {
    slug: "best-korean-skincare-for-acne",
    category: "Acne Care",
    title: "ব্রণের জন্য সেরা ১০টি কোরিয়ান স্কিনকেয়ার প্রোডাক্ট (বাংলাদেশ গাইড)",
    author: "Nusrat Jahan",
    authorInitial: "N",
    date: "5/07/2026",
    heroImage: "/images/articles/article-center.png",
    thumbImage: "/images/blogs/related-thumb.png",
    summary:
      "বাংলাদেশে ব্রণের সমস্যায় ভুগছেন এমন অনেকেই এখন Korean skincare-এর দিকে ঝুঁকছেন, কারণ এটি শুধু সাময়িকভাবে ব্রণ কমায় না—ত্বকের barrier repair এবং oil balance ঠিক রাখতে সাহায্য করে।",
    excerpt:
      "ব্রণপ্রবণ ত্বকের জন্য নিরাপদ ও কার্যকর কোরিয়ান ক্লিনজার, টোনার, সিরাম এবং সানস্ক্রিন গাইড।",
  },
  {
    slug: "authentic-global-beauty",
    category: "Brand Guide",
    title: "BBQ K Shop — Authentic Global Beauty & Skincare Products in Bangladesh",
    author: "Nusrat Jahan",
    authorInitial: "N",
    date: "6/13/2026",
    heroImage: "/images/articles/article-2.png",
    thumbImage: "/images/blogs/related-thumb.png",
    summary:
      "বাংলাদেশে আসল কোরিয়ান ও গ্লোবাল স্কিনকেয়ার প্রোডাক্ট চেনার উপায় এবং কীভাবে BBQ K Shop প্রতিটি প্রোডাক্টের ১০০% অথেনটিসিটি নিশ্চিত করে।",
    excerpt:
      "১০০% অরিজিনাল কোরিয়ান স্কিনকেয়ার ও বিউটি প্রোডাক্ট কেনার নির্ভরযোগ্য গাইড।",
  },
  {
    slug: "authentic-global-beauty-guide",
    category: "Skin Care",
    title: "Glass Skin Routine: ধাপে ধাপে কোরিয়ান স্কিনকেয়ার রুটিন গাইড",
    author: "Nusrat Jahan",
    authorInitial: "N",
    date: "6/13/2026",
    heroImage: "/images/articles/article-2.png",
    thumbImage: "/images/blogs/related-thumb.png",
    summary:
      "ডাবল ক্লিনজিং থেকে শুরু করে হাইড্রেটিং টোনার, অ্যাম্পুল, ময়েশ্চারাইজার ও সানস্ক্রিন—বাংলাদেশের আবহাওয়ার উপযোগী সহজ কোরিয়ান স্কিনকেয়ার রুটিন।",
    excerpt:
      "সহজ ৪ ধাপে প্রতিদিনের কোরিয়ান গ্লাস স্কিন রুটিন সাজিয়ে নিন।",
  },
  {
    slug: "niacinamide-serum-tips",
    category: "Ingredients",
    title: "Vitamin C বনাম Niacinamide: আপনার ত্বকের জন্য কোনটি সেরা?",
    author: "Nusrat Jahan",
    authorInitial: "N",
    date: "6/13/2026",
    heroImage: "/images/articles/article-4.png",
    thumbImage: "/images/blogs/related-thumb.png",
    summary:
      "ব্রাইটেনিং, পিগমেন্টেশন এবং একনে মার্কস দূর করতে Vitamin C নাকি Niacinamide ব্যবহার করবেন—ত্বকের ধরন অনুযায়ী সঠিক পরামর্শ।",
    excerpt:
      "ত্বকের উজ্জ্বলতা বাড়াতে দুই জনপ্রিয় অ্যাক্টিভ ইনগ্রেডিয়েন্টের তুলনামূলক গাইড।",
  },
];

export function resolveBlogBySlug(slug: string): BlogPost {
  return BLOG_POSTS.find((p) => p.slug === slug) ?? BLOG_POSTS[0]!;
}
