export type LanguageCode = "en" | "bn";

export interface SkinSchoolLesson {
  id: string;
  number: string;
  title: string;
  titleBn: string;
  lead: string;
  leadBn: string;
  body: string;
  bodyBn: string;
  remember: string[];
  rememberBn: string[];
  goodToKnow: string;
  goodToKnowBn: string;
  exploreLabel: string;
  exploreLabelBn: string;
  exploreHref: string;
}

export interface SkinSchoolChapter {
  id: string;
  number: string;
  title: string;
  titleBn: string;
  description: string;
  descriptionBn: string;
  lessonCount: number;
  lessons: SkinSchoolLesson[];
}

export const STARTER_15_ITEMS: { num: number; title: string; lessonId: string; chapterId: string }[] = [
  { num: 1, title: "What is acne, why does it happen and how can we manage it?", lessonId: "ch1-l1", chapterId: "ch-01" },
  { num: 4, title: "Why does skin become oily even after washing?", lessonId: "ch1-l10", chapterId: "ch-01" },
  { num: 7, title: "What is hyperpigmentation?", lessonId: "ch3-l1", chapterId: "ch-03" },
  { num: 10, title: "What is niacinamide and who should use it?", lessonId: "ch4-l1", chapterId: "ch-04" },
  { num: 13, title: "How do you choose a moisturizer for your skin type?", lessonId: "ch2-l1", chapterId: "ch-02" },
  { num: 2, title: "What are pores and why do they become more visible?", lessonId: "ch1-l2", chapterId: "ch-01" },
  { num: 5, title: "Oily skin vs dehydrated skin: what's the difference?", lessonId: "ch2-l2", chapterId: "ch-02" },
  { num: 8, title: "What are acne scars vs acne marks?", lessonId: "ch1-l7", chapterId: "ch-01" },
  { num: 11, title: "What are ceramides and why does your skin need them?", lessonId: "ch4-l2", chapterId: "ch-04" },
  { num: 14, title: "Why is sunscreen important even on cloudy days?", lessonId: "ch5-l1", chapterId: "ch-05" },
  { num: 3, title: "What are blackheads and whiteheads? What's the difference?", lessonId: "ch1-l3", chapterId: "ch-01" },
  { num: 6, title: "What is a damaged skin barrier?", lessonId: "ch2-l3", chapterId: "ch-02" },
  { num: 9, title: "What is skin purging vs a skin breakout?", lessonId: "ch5-l2", chapterId: "ch-05" },
  { num: 12, title: "What happens when you skip moisturizer?", lessonId: "ch6-l1", chapterId: "ch-06" },
  { num: 15, title: "Korean skincare vs Japanese skincare: what's the difference?", lessonId: "ch7-l1", chapterId: "ch-07" },
];

export const SKIN_SCHOOL_CHAPTERS: SkinSchoolChapter[] = [
  {
    id: "ch-01",
    number: "01",
    title: "Skin concerns 101",
    titleBn: "ত্বকের সাধারণ সমস্যা ১০১",
    description:
      "Acne, pores, blackheads and oil: what is actually happening in your skin, in plain words.",
    descriptionBn:
      "ব্রণ, পোরস, ব্ল্যাকহেডস ও অতিরিক্ত তেল—সহজ ভাষায় জেনে নিন আপনার ত্বকে আসলে কী ঘটে।",
    lessonCount: 10,
    lessons: [
      {
        id: "ch1-l1",
        number: "01",
        title: "What is acne, why does it happen and how can we manage it?",
        titleBn: "ব্রণ কী, কেন হয় এবং কীভাবে নিয়ন্ত্রণ করা যায়?",
        lead: "Acne starts when a pore gets clogged with oil (sebum) and dead skin cells.",
        leadBn: "লোমকূপে অতিরিক্ত তেল (সিবাম) ও মৃত কোষ জমে গেলে ব্রণের শুরু হয়।",
        body: "Acne-related bacteria can then grow inside it, and the skin reacts with redness and swelling. Consistent gentle cleansing, targeted actives like salicylic acid or benzoyl peroxide, and daily sunscreen help calm breakouts without harming your barrier.",
        bodyBn: "এরপর ব্যাকটেরিয়া জমে লালচে ভাব ও প্রদাহ তৈরি করে। মৃদু ক্লিনজার, স্যালিসিলিক অ্যাসিড বা নায়াসিনামাইড এবং নিয়মিত সানস্ক্রিন ত্বকের ক্ষতি না করেই ব্রণ কমাতে সাহায্য করে।",
        remember: [
          "Over-washing or harsh scrubbing worsens inflammation and triggers more oil.",
          "Salicylic acid (BHA) penetrates oil-clogged pores to clear congestion.",
          "Niacinamide helps regulate excess sebum and calm visible redness.",
          "Never pop active pimples — it pushes bacteria deeper and leaves dark marks.",
        ],
        rememberBn: [
          "বারবার বা কড়া স্ক্রাব দিয়ে মুখ ধুলে প্রদাহ আরও বাড়ে।",
          "স্যালিসিলিক অ্যাসিড (BHA) লোমকূপের ভেতরের তেল ও ময়লা পরিষ্কার করে।",
          "নায়াসিলিক অ্যাসিডের পাশাপাশি নায়াসিনামাইড তেল নিয়ন্ত্রণ ও লালচে ভাব কমায়।",
          "ব্রণ কখনোই নখ দিয়ে খুঁটবেন না—এতে দাগ স্থায়ী হতে পারে।",
        ],
        goodToKnow:
          "Myth: toothpaste dries out pimples safely. Toothpaste contains menthol and baking soda that burn the skin barrier and cause dark post-inflammatory marks.",
        goodToKnowBn:
          "ভুল ধারণা: টুথপেস্ট দিলে ব্রণ দ্রুত শুকিয়ে যায়। আসলে এটি ত্বকের ব্যারিয়ার পুড়িয়ে কালো দাগ তৈরি করে।",
        exploreLabel: "Explore: Acne & blemish care",
        exploreLabelBn: "দেখুন: একনে ও ব্লেমিশ কেয়ার",
        exploreHref: "/category/skin-care",
      },
      {
        id: "ch1-l2",
        number: "02",
        title: "What are pores and why do they become more visible?",
        titleBn: "পোরস কী এবং কেন এগুলো বড় দেখায়?",
        lead: "Pores are the openings of hair follicles, where your skin's natural oil comes out.",
        leadBn: "পোরস হলো ত্বকের লোমকূপের মুখ, যেখান দিয়ে প্রাকৃতিক তেল বের হয়।",
        body: "Everyone has them, and they are meant to be there. They look bigger when they fill with oil and debris, when skin produces more oil, and as skin loses firmness with age and sun damage.",
        bodyBn: "সবার ত্বকেই পোরস থাকে। অতিরিক্ত তেল, ময়লা জমে থাকলে কিংবা রোদের ক্ষতির কারণে কোলাজেন কমে গেলে পোরস বড় দেখায়।",
        remember: [
          "Pores cannot be permanently shrunk, closed or removed — no product can do that.",
          "Keeping them clean makes them look smaller, because a clear pore reflects less shadow.",
          "Salicylic acid (BHA), niacinamide and retinoids can improve how pores look over time.",
          "Daily sunscreen protects the collagen that keeps the pore walls firm.",
        ],
        rememberBn: [
          "কোনো প্রোডাক্টই পোরস স্থায়ীভাবে বন্ধ বা অদৃশ্য করতে পারে না।",
          "পোরস পরিষ্কার রাখলে ছায়া কম পড়ে এবং দেখতে ছোট লাগে।",
          "স্যালিসিলিক অ্যাসিড (BHA), নায়াসিনামাইড এবং রেটিনয়েড পোরসের গঠন উন্নত করে।",
          "প্রতিদিন সানস্ক্রিন ব্যবহার করলে কোলাজেন সুরক্ষিত থাকে।",
        ],
        goodToKnow:
          "Myth: cold water or ice 'closes' pores. Pores do not open and close; cold only tightens skin for a few minutes.",
        goodToKnowBn:
          "ভুল ধারণা: বরফ বা ঠান্ডা পানি পোরস বন্ধ করে দেয়। পোরস দরজার মতো খোলে বা বন্ধ হয় না; ঠান্ডা শুধু সাময়িকভাবে ত্বক টানটান করে।",
        exploreLabel: "Explore: BHA and pore toners",
        exploreLabelBn: "দেখুন: BHA ও পোর টোনার",
        exploreHref: "/category/toners",
      },
      {
        id: "ch1-l3",
        number: "03",
        title: "What are blackheads and whiteheads? What's the difference?",
        titleBn: "ব্ল্যাকহেডস ও হোয়াইটহেডস কী এবং এদের পার্থক্য কী?",
        lead: "Both blackheads and whiteheads are clogged pores (comedones) — the only difference is whether the pore stays open or closed.",
        leadBn: "ব্ল্যাকহেডস ও হোয়াইটহেডস উভয়ই বন্ধ হয়ে যাওয়া লোমকূপ—পার্থক্য শুধু মুখ খোলা নাকি বন্ধ তার ওপর।",
        body: "When a clogged pore stays open to air, the oil oxidizes and turns dark (blackhead). When a thin layer of skin covers it, it stays pale or white (whitehead).",
        bodyBn: "লোমকূপের মুখ খোলা থাকলে বাতাসের সংস্পর্শে তেল অক্সিডাইজ হয়ে কালো দেখায় (ব্ল্যাকহেডস), আর চামড়ায় ঢাকা থাকলে সাদা দেখায় (হোয়াইটহেডস)।",
        remember: [
          "Blackheads are oxidized oil, not trapped dirt.",
          "Gentle oil cleansing followed by BHA dissolves stubborn congestion safely.",
          "Avoid harsh pore strips weekly — they irritate skin and enlarge pore appearance.",
          "Lightweight non-comedogenic moisturizers keep pores balanced.",
        ],
        rememberBn: [
          "ব্ল্যাকহেডস মানেই ময়লা নয়—এটি অক্সিডাইজড সিবাম।",
          "অয়েল ক্লিনজিং এবং BHA নিয়মিত ব্যবহারে এগুলো সহজে দূর হয়।",
          "বারবার পোর স্ট্রিপ টানলে ত্বকের ক্ষতি হতে পারে।",
          "নন-কমেডোজেনিক ময়েশ্চারাইজার ব্যবহার করুন।",
        ],
        goodToKnow:
          "Oil dissolves oil: using a light Korean cleansing oil for 60 seconds helps loosen sebaceous plugs without squeezing.",
        goodToKnowBn:
          "তেল তেলকে গলিয়ে দেয়: ৬০ সেকেন্ড ক্লিনজিং অয়েল ম্যাসাজ করলে ব্ল্যাকহেডস চাপ না দিয়েই নরম হয়ে বেরিয়ে আসে।",
        exploreLabel: "Explore: Cleansing oils & BHA",
        exploreLabelBn: "দেখুন: ক্লিনজিং অয়েল ও BHA",
        exploreHref: "/category/cleansers",
      },
      {
        id: "ch1-l4",
        number: "04",
        title: "What is comedonal acne?",
        titleBn: "কমেডোনাল একনে কী?",
        lead: "Comedonal acne consists of small, flesh-colored bumps (blackheads and whiteheads) without deep redness or pus.",
        leadBn: "কমেডোনাল একনে হলো লালচে প্রদাহ বা পুঁজ ছাড়াই ছোট ছোট দানাদার বাম্প।",
        body: "It commonly appears on the forehead, chin, and jawline when dead skin cells shed unevenly. Chemical exfoliants like salicylic acid or adapalene gently speed up cell turnover.",
        bodyBn: "সাধারণত কপাল, থুতনি ও চোয়ালে এটি বেশি দেখা যায়। স্যালিসিলিক অ্যাসিড বা রেটিনয়েড ত্বকের কোষ পুনর্গঠনে সাহায্য করে।",
        remember: [
          "Consistency beats strength — start exfoliating 2–3 nights a week.",
          "Check hair products and heavy balms if bumps cluster along the hairline.",
          "Hydrating toners prevent dryness while treating congestion.",
          "Give active routines 6–8 weeks to smooth texture.",
        ],
        rememberBn: [
          "সপ্তাহে ২–৩ রাত এক্সফোলিয়েট করাই যথেষ্ট।",
          "কপালে বাম্প হলে হেয়ার অয়েল বা ভারী ক্রিম এড়িয়ে চলুন।",
          "হাইড্রেটিং টোনার ত্বকের শুষ্কতা কমায়।",
          "ফলাফল পেতে ৬–৮ সপ্তাহ ধৈর্য ধরুন।",
        ],
        goodToKnow:
          "Physical walnut or apricot scrubs cannot unclog comedones; they only scratch the surface.",
        goodToKnowBn:
          "দানাযুক্ত স্ক্রাব কমেডোন দূর করে না, বরং ত্বকের উপরিভাগে সূক্ষ্ম ক্ষত তৈরি করে।",
        exploreLabel: "Explore: Exfoliating serums",
        exploreLabelBn: "দেখুন: এক্সফোলিয়েটিং সিরাম",
        exploreHref: "/category/serums",
      },
      {
        id: "ch1-l5",
        number: "05",
        title: "What are fungal acne-like breakouts?",
        titleBn: "ফাঙ্গাল একনের মতো ব্রেকআউট কী?",
        lead: "Uniform, itchy clusters of tiny bumps on the forehead or chest may be Malassezia folliculitis rather than bacterial acne.",
        leadBn: "কপাল বা বুকে একই মাপের চুলকানিযুক্ত ছোট দানা ব্যাকটেরিয়ার বদলে ইস্টের কারণে হতে পারে।",
        body: "Humid weather, sweat, and heavy oils feed yeast inside hair follicles. Breathable gel moisturizers and gentle cleansing help keep humid-climate skin comfortable.",
        bodyBn: "ভ্যাপসা গরম ও ঘামের কারণে এটি বেড়ে যায়। হালকা জেল ময়েশ্চারাইজার ত্বককে স্বস্তিদায়ক রাখে।",
        remember: [
          "Typical acne antibiotics do not improve fungal-style bumps.",
          "Wash sweat off promptly after commuting or workouts.",
          "Opt for lightweight, oil-free gel textures in humid months.",
          "Consult a dermatologist if itchy clusters persist.",
        ],
        rememberBn: [
          "সাধারণ একনের অ্যান্টিবায়োটিক ফাঙ্গাল ব্রেকআউটে কাজ করে না।",
          "ঘাম জমে থাকলে দ্রুত মুখ ধুয়ে ফেলুন।",
          "ভ্যাপসা গরমে অয়েল-ফ্রি জেল ময়েশ্চারাইজার বেছে নিন।",
          "দীর্ঘদিন থাকলে চর্মরোগ বিশেষজ্ঞের পরামর্শ নিন।",
        ],
        goodToKnow:
          "In Bangladesh's humid summers, switching from thick creams to watery centella gels makes an immediate difference.",
        goodToKnowBn:
          "বাংলাদেশের আর্দ্র গরমে ভারী ক্রিমের বদলে সেন্টেলা জেল ব্যবহার করলে দ্রুত আরাম মেলে।",
        exploreLabel: "Explore: Lightweight gel moisturizers",
        exploreLabelBn: "দেখুন: লাইটওয়েট জেল ময়েশ্চারাইজার",
        exploreHref: "/category/moisturizers",
      },
      {
        id: "ch1-l6",
        number: "06",
        title: "What is hormonal acne and where does it appear?",
        titleBn: "হরমোনাল একনে কী এবং কোথায় দেখা যায়?",
        lead: "Deep, tender breakouts along the lower cheeks, jawline, and chin often fluctuate with hormonal cycles and stress.",
        leadBn: "চোয়াল, থুতনি এবং গালের নিচের অংশে ব্যথাযুক্ত বড় ব্রণ সাধারণত হরমোনের ওঠানামার সাথে সম্পর্কিত।",
        body: "Hormonal shifts stimulate oil glands deep in the skin. Soothing ingredients like Centella Asiatica (Cica), azelaic acid, and pimple patches protect healing skin.",
        bodyBn: "হরমোনাল পরিবর্তনে ত্বকের গ্রন্থি বেশি সিবাম তৈরি করে। সেন্টেলা এশিয়াটিকা ও পিম্পল প্যাচ প্রদাহ কমাতে সাহায্য করে।",
        remember: [
          "Hydrocolloid patches absorb fluid overnight and stop accidental picking.",
          "Calming Cica serums reduce swelling and redness gently.",
          "Sleep quality and stress management directly affect oil surges.",
          "Spot-treat gently instead of stripping your whole face.",
        ],
        rememberBn: [
          "হাইড্রোকলয়েড পিম্পল প্যাচ রাতারাতি ব্রণের রস শোষণ করে নেয়।",
          "সিকা বা সেন্টেলা সিরাম লালচে ভাব ও ব্যথা কমায়।",
          "পর্যাপ্ত ঘুম ও স্ট্রেস কমানো জরুরি।",
          "পুরো মুখে কড়া প্রোডাক্ট না দিয়ে শুধু ব্রণের স্থানে লাগান।",
        ],
        goodToKnow:
          "Hydrocolloid patches work best on clean, completely dry skin before applying serums or creams.",
        goodToKnowBn:
          "সিরাম বা ক্রিম লাগানোর আগে পরিষ্কার ও শুকনো ত্বকে পিম্পল প্যাচ লাগালে সবচেয়ে ভালো কাজ করে।",
        exploreLabel: "Explore: Soothing Cica care",
        exploreLabelBn: "দেখুন: সুদিং সিকা কেয়ার",
        exploreHref: "/category/skin-care",
      },
      {
        id: "ch1-l7",
        number: "07",
        title: "What are acne scars vs acne marks?",
        titleBn: "একনে স্কার বনাম একনে মার্কসের পার্থক্য কী?",
        lead: "Flat red or brown spots left after a pimple heals are marks (PIE/PIH), while indented or raised texture changes are scars.",
        leadBn: "ব্রণ সেরে যাওয়ার পর সমান লালচে বা কালো দাগকে মার্কস বলে, আর ত্বকে গর্ত বা উঁচু দাগকে স্কার বলে।",
        body: "Flat marks fade noticeably with vitamin C, niacinamide, alpha arbutin, and strict sunscreen. True indented scars require professional dermatology treatments alongside daily sun protection.",
        bodyBn: "ফ্ল্যাট দাগ ভিটামিন সি, নায়াসিনামাইড এবং সানস্ক্রিনে ধীরে ধীরে মিলিয়ে যায়, তবে গভীর গর্তের জন্য ডার্মাটোলজিস্টের চিকিৎসা প্রয়োজন।",
        remember: [
          "Red marks (PIE) need soothing hydration and SPF.",
          "Brown marks (PIH) respond well to niacinamide, vitamin C, and arbutin.",
          "Sun exposure darkens healing spots faster than anything else.",
          "Preventing inflammation early is the easiest way to avoid scarring.",
        ],
        rememberBn: [
          "লালচে দাগের (PIE) জন্য সুদিং হাইড্রেশন ও সানস্ক্রিন দরকার।",
          "বাদামী দাগে (PIH) নায়াসিনামাইড ও ভিটামিন সি দারুণ কাজ করে।",
          "রোদ যেকোনো দাগকে আরও গাঢ় করে তোলে।",
          "ব্রণ শুরুতেই শান্ত করলে দাগ হওয়ার ঝুঁকি কমে।",
        ],
        goodToKnow:
          "Without daily SPF 50+, brightening serums cannot fade dark spots effectively.",
        goodToKnowBn:
          "প্রতিদিন SPF 50+ সানস্ক্রিন ছাড়া ব্রাইটেনিং সিরাম দাগ দূর করতে পারে না।",
        exploreLabel: "Explore: Brightening & dark spot serums",
        exploreLabelBn: "দেখুন: ব্রাইটেনিং ও ডার্ক স্পট সিরাম",
        exploreHref: "/category/serums",
      },
      {
        id: "ch1-l8",
        number: "08",
        title: "Why do we get pimples on the forehead, cheeks and chin?",
        titleBn: "কপাল, গাল ও থুতনিতে কেন ব্রণ হয়?",
        lead: "Different facial zones have different oil gland densities and everyday contact triggers.",
        leadBn: "মুখের বিভিন্ন অংশে তেল গ্রন্থির ঘনত্ব এবং দৈনন্দিন স্পর্শের কারণে ব্রণ হয়।",
        body: "Forehead breakouts often link to sweat and hair products, cheek breakouts to pillowcases and phone screens, and chin breakouts to hormonal oil shifts.",
        bodyBn: "কপালে ঘাম বা হেয়ার প্রোডাক্ট, গালে বালিশের কভার বা ফোনের স্ক্রিন এবং থুতনিতে হরমোনাল কারণে ব্রণ বেশি হয়।",
        remember: [
          "Change pillowcases every 3–4 days to reduce bacterial buildup.",
          "Wipe phone screens regularly if you notice one-sided cheek breakouts.",
          "Keep conditioner and hair oils off your forehead and hairline.",
          "Avoid resting your chin on your hands at your desk.",
        ],
        rememberBn: [
          "প্রতি ৩–৪ দিন পরপর বালিশের কভার পরিবর্তন করুন।",
          "ফোনের স্ক্রিন নিয়মিত পরিষ্কার রাখুন।",
          "কন্ডিশনার বা হেয়ার অয়েল কপালে লাগতে দেবেন না।",
          "কাজের সময় থুতনিতে হাত দিয়ে বসে থাকা এড়িয়ে চলুন।",
        ],
        goodToKnow:
          "Face mapping is a helpful clue for habits, not a strict medical diagnosis of internal organs.",
        goodToKnowBn:
          "ফেস ম্যাপিং আপনার দৈনন্দিন অভ্যাস বুঝতে সাহায্য করে, এটি কোনো অভ্যন্তরীণ রোগের নির্ণয় নয়।",
        exploreLabel: "Explore: Gentle daily cleansers",
        exploreLabelBn: "দেখুন: মৃদু ডেইলি ক্লিনজার",
        exploreHref: "/category/cleansers",
      },
      {
        id: "ch1-l9",
        number: "09",
        title: "What are sebaceous filaments? Are they normal?",
        titleBn: "সিবাসিয়াস ফিলামেন্ট কী? এগুলো কি স্বাভাবিক?",
        lead: "Those tiny grayish-tan dots across your nose and chin are sebaceous filaments — completely normal oil channels.",
        leadBn: "নাক ও থুতনির ওপরের ছোট ধূসর বা হলদেটে বিন্দুগুলো সিবাসিয়াস ফিলামেন্ট—যা সম্পূর্ণ স্বাভাবিক।",
        body: "Unlike blackheads, sebaceous filaments refill naturally every few weeks because they help carry sebum to the surface. Gentle cleansing oils and BHA keep them less noticeable.",
        bodyBn: "এগুলো ব্ল্যাকহেডস নয়, বরং ত্বকের স্বাভাবিক তেল পরিবাহক পথ। ক্লিনজিং অয়েল ও BHA ব্যবহারে এগুলো পরিষ্কার ও কম দৃশ্যমান থাকে।",
        remember: [
          "Every adult has sebaceous filaments on the nose — they cannot be erased forever.",
          "Squeezing them damages surrounding capillaries and stretches pores.",
          "Use oil cleanser + BHA 2 times a week for smooth-looking nose texture.",
          "Keep skin hydrated so oil stays fluid instead of waxy.",
        ],
        rememberBn: [
          "প্রায় সবার নাকেই সিবাসিয়াস ফিলামেন্ট থাকে—এটি রোগ নয়।",
          "চেপে বের করার চেষ্টা করলে ত্বকের সূক্ষ্ম শিরা ও পোরসের ক্ষতি হয়।",
          "সপ্তাহে ২ বার অয়েল ক্লিনজার ও BHA ব্যবহার করুন।",
          "ত্বক হাইড্রেটেড রাখুন।",
        ],
        goodToKnow:
          "If a dot is flat, uniform, and evenly spaced across the nose, it is almost certainly a sebaceous filament, not a blackhead.",
        goodToKnowBn:
          "নাকের ওপর সমান দূরত্বে থাকা সূক্ষ্ম বিন্দুগুলো সাধারণত সিবাসিয়াস ফিলামেন্ট, ব্ল্যাকহেডস নয়।",
        exploreLabel: "Explore: Pore care essentials",
        exploreLabelBn: "দেখুন: পোর কেয়ার এসেনশিয়ালস",
        exploreHref: "/category/cleansers",
      },
      {
        id: "ch1-l10",
        number: "10",
        title: "Why does skin become oily even after washing?",
        titleBn: "মুখ ধোয়ার পরও কেন ত্বক আবার তেলতেলে হয়ে যায়?",
        lead: "Harsh foaming cleansers strip away surface moisture, leaving skin tight and triggering rebound oiliness.",
        leadBn: "কড়া ফোমিং ক্লিনজার ত্বকের স্বাভাবিক আর্দ্রতা কেড়ে নেয়, ফলে ত্বক আরও বেশি তেল তৈরি করে।",
        body: "Switching to a low-pH gentle cleanser and applying a lightweight hydrating toner + gel moisturizer immediately locks in water so your skin stops overcompensating.",
        bodyBn: "লো-pH মৃদু ক্লিনজার এবং হাইড্রেটিং টোনার ও জেল ময়েশ্চারাইজার ব্যবহার করলে ত্বকের তেল ও পানির ভারসাম্য বজায় থাকে।",
        remember: [
          "If skin feels squeaky-tight after washing, your cleanser is too harsh.",
          "Always apply moisturizer even if you have oily skin.",
          "Look for low-pH (5.0–6.0) gel cleansers.",
          "Blotting papers remove midday shine without disturbing sunscreen.",
        ],
        rememberBn: [
          "মুখ ধোয়ার পর টানটান লাগলে বুঝবেন ক্লিনজারটি বেশি কড়া।",
          "তৈলাক্ত ত্বকেও হালকা ময়েশ্চারাইজার ব্যবহার জরুরি।",
          "লো-pH (৫.০–৬.০) জেল ক্লিনজার বেছে নিন।",
          "দিনের বেলা অতিরিক্ত তেল মুছতে ব্লটিং পেপার ব্যবহার করুন।",
        ],
        goodToKnow:
          "Washing more than twice a day (morning and night) usually increases oiliness instead of reducing it.",
        goodToKnowBn:
          "দিনে ২ বারের বেশি ফেসওয়াশ ব্যবহার করলে তেল কমার বদলে আরও বেড়ে যায়।",
        exploreLabel: "Explore: Low-pH gentle cleansers",
        exploreLabelBn: "দেখুন: লো-pH জেন্টল ক্লিনজার",
        exploreHref: "/category/cleansers",
      },
    ],
  },
  {
    id: "ch-02",
    number: "02",
    title: "Skin types & skin conditions",
    titleBn: "ত্বকের ধরন ও অবস্থা",
    description:
      "Learn how to tell oily, dry, combination, sensitive, and dehydrated skin apart.",
    descriptionBn:
      "তৈলাক্ত, শুষ্ক, কম্বিনেশন, সংবেদনশীল ও ডিহাইড্রেটেড ত্বক চেনার সহজ উপায়।",
    lessonCount: 10,
    lessons: [
      {
        id: "ch2-l1",
        number: "01",
        title: "How do you choose a moisturizer for your skin type?",
        titleBn: "ত্বকের ধরন অনুযায়ী সঠিক ময়েশ্চারাইজার কীভাবে বাছাই করবেন?",
        lead: "Moisturizers balance water and lipids — oily skin prefers gel-creams, while dry skin thrives with richer ceramide creams.",
        leadBn: "তৈলাক্ত ত্বকের জন্য হালকা জেল-ক্রিম এবং শুষ্ক ত্বকের জন্য সেরামাইডযুক্ত সমৃদ্ধ ক্রিম সবচেয়ে ভালো।",
        body: "Even acne-prone skin needs hydration to keep its barrier resilient. Look for hyaluronic acid, panthenol, and squalane for breathable comfort.",
        bodyBn: "ব্রণপ্রবণ ত্বকেও আর্দ্রতা প্রয়োজন। হায়ালুরনিক অ্যাসিড, প্যানথেনল ও স্কোয়ালেন ত্বক ভারী না করেই আর্দ্র রাখে।",
        remember: [
          "Gel textures suit oily and humid-weather skin.",
          "Ceramide and shea creams protect dry, flaky skin.",
          "Apply moisturizer on slightly damp skin to seal in hydration.",
        ],
        rememberBn: [
          "তৈলাক্ত ও গরম আবহাওয়ায় জেল ময়েশ্চারাইজার সেরা।",
          "শুষ্ক ও খসখসে ত্বকের জন্য সেরামাইড ক্রিম উপযোগী।",
          "হালকা ভেজা ত্বকে ময়েশ্চারাইজার লাগালে আর্দ্রতা বেশি সময় থাকে।",
        ],
        goodToKnow:
          "Skipping moisturizer makes oily skin produce more sebum and makes dry lines look deeper.",
        goodToKnowBn:
          "ময়েশ্চারাইজার বাদ দিলে তৈলাক্ত ত্বক আরও তেল তৈরি করে এবং শুষ্ক ত্বকে বলিরেখা স্পষ্ট হয়।",
        exploreLabel: "Explore: Moisturizers by skin type",
        exploreLabelBn: "দেখুন: ত্বকের ধরন অনুযায়ী ময়েশ্চারাইজার",
        exploreHref: "/category/moisturizers",
      },
      {
        id: "ch2-l2",
        number: "02",
        title: "Oily skin vs dehydrated skin: what's the difference?",
        titleBn: "তৈলাক্ত ত্বক বনাম ডিহাইড্রেটেড ত্বকের পার্থক্য কী?",
        lead: "Oily is a skin type (excess sebum), while dehydrated is a temporary condition (lack of water).",
        leadBn: "তৈলাক্ত ত্বক হলো ধরন (অতিরিক্ত তেল), আর ডিহাইড্রেটেড হলো অবস্থা (পানির অভাব)।",
        body: "You can have oily and dehydrated skin at the same time — shiny on the surface yet tight underneath. Watery humectant layers restore bounce rapidly.",
        bodyBn: "একইসাথে ত্বক তৈলাক্ত ও পানিশূন্য হতে পারে। হাইড্রেটিং টোনার ও সিরাম দ্রুত ত্বকের পানির ঘাটতি পূরণ করে।",
        remember: [
          "Hydration = water (hyaluronic acid, glycerin, snail mucin).",
          "Moisture = oil/lipids (ceramides, squalane).",
          "Dehydrated skin improves fast once harsh scrubs are paused.",
        ],
        rememberBn: [
          "হাইড্রেশন মানে পানি (হায়ালুরনিক অ্যাসিড, গ্লিসারিন)।",
          "ময়েশ্চার মানে তেল/লিপিড (সেরামাইড, স্কোয়ালেন)।",
          "কড়া স্ক্রাব বন্ধ করলে ডিহাইড্রেশন দ্রুত সারে।",
        ],
        goodToKnow:
          "Layering 2 thin coats of hydrating toner helps dehydrated skin absorb moisture without feeling greasy.",
        goodToKnowBn:
          "হাইড্রেটিং টোনারের দুটি পাতলা লেয়ার ত্বক চিটচিটে না করেই পানির ঘাটতি দূর করে।",
        exploreLabel: "Explore: Hydrating toners",
        exploreLabelBn: "দেখুন: হাইড্রেটিং টোনার",
        exploreHref: "/category/toners",
      },
      {
        id: "ch2-l3",
        number: "03",
        title: "What is a damaged skin barrier?",
        titleBn: "ড্যামেজড স্কিন ব্যারিয়ার কী?",
        lead: "Your skin barrier is the outer protective shield keeping moisture in and irritants out.",
        leadBn: "স্কিন ব্যারিয়ার হলো ত্বকের বাইরের সুরক্ষা স্তর, যা আর্দ্রতা ধরে রাখে এবং জীবাণু দূরে রাখে।",
        body: "When over-exfoliation, strong acids, or harsh weather weaken it, skin stings, flakes, and breaks out easily. Pause strong actives and focus on ceramides, panthenol, and centella for 2 weeks.",
        bodyBn: "অতিরিক্ত এক্সফোলিয়েশন বা কড়া প্রোডাক্টে এটি দুর্বল হলে জ্বালাপোড়া ও লালচে ভাব হয়। তখন অ্যাক্টিভস বন্ধ করে সেরামাইড ও প্যানথেনল ব্যবহার করুন।",
        remember: [
          "Stinging when applying plain moisturizer is a classic barrier warning.",
          "Pause AHAs, BHAs, and retinoids until stinging stops.",
          "Ceramides + Centella Asiatica repair barrier lipids effectively.",
        ],
        rememberBn: [
          "সাধারণ ময়েশ্চারাইজার লাগালেও জ্বালা করলে বুঝবেন ব্যারিয়ার ক্ষতিগ্রস্ত।",
          "সুস্থ না হওয়া পর্যন্ত AHA, BHA ও রেটিনল বন্ধ রাখুন।",
          "সেরামাইড ও সেন্টেলা ব্যারিয়ার দ্রুত মেরামত করে।",
        ],
        goodToKnow:
          "A compromised barrier usually recovers within 14–28 days with a simple 3-step routine: gentle cleanser, barrier cream, sunscreen.",
        goodToKnowBn:
          "সহজ ৩ ধাপের রুটিন মেনে চললে ১৪–২৮ দিনের মধ্যেই স্কিন ব্যারিয়ার সুস্থ হয়ে যায়।",
        exploreLabel: "Explore: Barrier repair creams",
        exploreLabelBn: "দেখুন: ব্যারিয়ার রিপেয়ার ক্রিম",
        exploreHref: "/category/moisturizers",
      },
    ],
  },
  {
    id: "ch-03",
    number: "03",
    title: "Skin texture, pigmentation & ageing",
    titleBn: "ত্বকের টেক্সচার, পিগমেন্টেশন ও এজিং",
    description:
      "Dark spots, uneven tone, fine lines and sun damage explained clearly.",
    descriptionBn: "ডার্ক স্পট, অসম রঙ, ফাইন লাইনস ও রোদের ক্ষতির বিজ্ঞানভিত্তিক ব্যাখ্যা।",
    lessonCount: 10,
    lessons: [
      {
        id: "ch3-l1",
        number: "01",
        title: "What is hyperpigmentation?",
        titleBn: "হাইপারপিগমেন্টেশন কী?",
        lead: "Hyperpigmentation happens when melanin is overproduced in certain spots, creating darker patches on the skin.",
        leadBn: "ত্বকের নির্দিষ্ট স্থানে অতিরিক্ত মেলানিন তৈরি হলে কালো বা বাদামী দাগ দেখা যায়, একে হাইপারপিগমেন্টেশন বলে।",
        body: "Sun exposure, healed acne marks, and hormonal shifts are the main triggers in Bangladesh. Combining daily broad-spectrum sunscreen with brightening actives gradually evens skin tone.",
        bodyBn: "রোদ, ব্রণের পরের দাগ ও হরমোনাল পরিবর্তন এর প্রধান কারণ। প্রতিদিন সানস্ক্রিন ও ব্রাইটেনিং সিরাম ব্যবহারে দাগ হালকা হয়।",
        remember: [
          "UV light stimulates melanin even indoors near windows.",
          "Vitamin C, niacinamide, and tranexamic acid fade stubborn spots safely.",
          "Expect visible brightening after 6–12 weeks of consistent use.",
        ],
        rememberBn: [
          "জানালার পাশের রোদেও মেলানিন সক্রিয় হয়।",
          "ভিটামিন সি, নায়াসিনামাইড ও ট্র্যানেক্সামিক অ্যাসিড নিরাপদ সমাধান।",
          "দৃশ্যমান পরিবর্তনের জন্য ৬–১২ সপ্তাহ নিয়মিত ব্যবহার প্রয়োজন।",
        ],
        goodToKnow:
          "Avoid unregulated 'instant whitening' creams containing mercury or hidden steroids — they permanently thin the skin.",
        goodToKnowBn:
          "স্টেরয়েড বা মার্কারিযুক্ত 'রাতারাতি ফর্সা' ক্রিম ত্বকের স্থায়ী ক্ষতি করে—এগুলো এড়িয়ে চলুন।",
        exploreLabel: "Explore: Brightening serums",
        exploreLabelBn: "দেখুন: ব্রাইটেনিং সিরাম",
        exploreHref: "/category/serums",
      },
    ],
  },
  {
    id: "ch-04",
    number: "04",
    title: "Ingredients & skincare science",
    titleBn: "ইনগ্রেডিয়েন্টস ও স্কিনকেয়ার সায়েন্স",
    description:
      "Niacinamide, ceramides, hyaluronic acid, retinol and how labels actually work.",
    descriptionBn:
      "নায়াসিনামাইড, সেরামাইড, হায়ালুরনিক অ্যাসিড ও রেটিনলের সঠিক ব্যবহার।",
    lessonCount: 10,
    lessons: [
      {
        id: "ch4-l1",
        number: "01",
        title: "What is niacinamide and who should use it?",
        titleBn: "নায়াসিনামাইড কী এবং কাদের ব্যবহার করা উচিত?",
        lead: "Niacinamide (Vitamin B3) is a multitasking all-rounder that strengthens the skin barrier, balances oil, and brightens dull tone.",
        leadBn: "নায়াসিনামাইড (ভিটামিন বি৩) একটি বহুমুখী উপাদান যা ব্যারিয়ার মজবুত করে, তেল কমায় ও উজ্জ্বলতা বাড়ায়।",
        body: "At 2%–5%, it suits nearly every skin type including sensitive skin. Higher 10% formulas work well for oily, resilient skin looking to minimize enlarged pores.",
        bodyBn: "২%–৫% মাত্রা প্রায় সব ত্বকের জন্য নিরাপদ, আর তৈলাক্ত ত্বকের জন্য ১০% ফর্মুলা পোরস ও দাগ কমাতে সাহায্য করে।",
        remember: [
          "Pairs safely with hyaluronic acid, ceramides, sunscreen, and retinol.",
          "2%–5% gives full barrier & brightening benefits without irritation.",
          "Ideal for both morning and evening routines.",
        ],
        rememberBn: [
          "হায়ালুরনিক অ্যাসিড, সেরামাইড ও সানস্ক্রিনের সাথে সহজে ব্যবহার করা যায়।",
          "২%–৫% মাত্রাই সংবেদনশীল ত্বকের জন্য যথেষ্ট কার্যকর।",
          "সকাল ও রাত—দুই সময়েই ব্যবহার করা যায়।",
        ],
        goodToKnow:
          "Myth: you can never use niacinamide with vitamin C. Modern stabilized formulas work great together.",
        goodToKnowBn:
          "ভুল ধারণা: নায়াসিনামাইড ও ভিটামিন সি একসাথে ব্যবহার করা যায় না। আধুনিক ফর্মুলায় এগুলো একসাথে দারুণ কাজ করে।",
        exploreLabel: "Explore: Niacinamide serums",
        exploreLabelBn: "দেখুন: নায়াসিনামাইড সিরাম",
        exploreHref: "/category/serums",
      },
      {
        id: "ch4-l2",
        number: "02",
        title: "What are ceramides and why does your skin need them?",
        titleBn: "সেরামাইড কী এবং ত্বকের জন্য এটি কেন জরুরি?",
        lead: "Ceramides are the natural 'mortar' holding your skin cells together to lock in hydration.",
        leadBn: "সেরামাইড হলো ত্বকের কোষগুলোকে ধরে রাখা প্রাকৃতিক লিপিড, যা আর্দ্রতা আটকে রাখে।",
        body: "When skin loses ceramides from harsh cleansers, cold air, or over-exfoliating, it feels rough and sensitive. Korean barrier creams replenish ceramides rapidly.",
        bodyBn: "কড়া ক্লিনজার বা শুষ্ক আবহাওয়ায় সেরামাইড কমে গেলে ত্বক খসখসে হয়। কোরিয়ান ব্যারিয়ার ক্রিম দ্রুত এই ঘাটতি পূরণ করে।",
        remember: [
          "Look for Ceramide NP, AP, and EOP on ingredient lists.",
          "Essential after using salicylic acid, AHA, or retinol.",
          "Safe for sensitive, eczema-prone, and post-acne skin.",
        ],
        rememberBn: [
          "ইনগ্রেডিয়েন্ট লিস্টে Ceramide NP, AP, EOP দেখে কিনুন।",
          "BHA, AHA বা রেটিনল ব্যবহারের পর সেরামাইড ক্রিম ব্যবহার করুন।",
          "সংবেদনশীল ত্বকের জন্য সম্পূর্ণ নিরাপদ।",
        ],
        goodToKnow:
          "Ceramides work even better when combined with cholesterol and fatty acids in a 3:1:1 skin-identical ratio.",
        goodToKnowBn:
          "কোলেস্টেরল ও ফ্যাটি অ্যাসিডের সাথে মিশলে সেরামাইড আরও দ্রুত ত্বক মেরামত করে।",
        exploreLabel: "Explore: Ceramide moisturizers",
        exploreLabelBn: "দেখুন: সেরামাইড ময়েশ্চারাইজার",
        exploreHref: "/category/moisturizers",
      },
    ],
  },
  {
    id: "ch-05",
    number: "05",
    title: "Everyday skincare problems",
    titleBn: "দৈনন্দিন স্কিনকেয়ার সমস্যা",
    description:
      "Sunscreen habits, skin purging vs breakouts, and common routine mistakes.",
    descriptionBn:
      "সানস্ক্রিনের অভ্যাস, স্কিন পার্জ বনাম ব্রেকআউট এবং সাধারণ ভুলগুলো।",
    lessonCount: 10,
    lessons: [
      {
        id: "ch5-l1",
        number: "01",
        title: "Why is sunscreen important even on cloudy days?",
        titleBn: "মেঘলা দিনেও সানস্ক্রিন ব্যবহার কেন জরুরি?",
        lead: "Up to 80% of UV rays pass right through clouds and glass windows, causing tanning, spots, and premature collagen loss.",
        leadBn: "মেঘলা দিনেও প্রায় ৮০% UV রশ্মি ত্বকে পৌঁছায় এবং কালো দাগ ও অকালে বয়সের ছাপ ফেলে।",
        body: "Korean sunscreens offer lightweight, zero-white-cast SPF 50+ PA++++ protection that feels like a hydrating essence in Bangladesh's climate.",
        bodyBn: "কোরিয়ান সানস্ক্রিনগুলো হোয়াইট-কাস্ট ছাড়াই হালকা এসেন্সের মতো ত্বকে মিশে যায় এবং SPF 50+ সুরক্ষা দেয়।",
        remember: [
          "Use the two-finger rule for face and neck coverage.",
          "Reapply every 2–3 hours when outdoors in direct sunlight.",
          "PA++++ indicates the highest UVA protection against dark spots.",
        ],
        rememberBn: [
          "মুখ ও গলার জন্য দুই আঙুল পরিমাণ সানস্ক্রিন ব্যবহার করুন।",
          "রোদে থাকলে প্রতি ২–৩ ঘণ্টা পর পুনরায় লাগান।",
          "PA++++ সর্বোচ্চ UVA সুরক্ষা নিশ্চিত করে।",
        ],
        goodToKnow:
          "Skipping sunscreen undoes months of progress from brightening serums and acne treatments.",
        goodToKnowBn:
          "সানস্ক্রিন বাদ দিলে দাগ দূর করার সব সিরামের পরিশ্রম বৃথা হয়ে যায়।",
        exploreLabel: "Explore: Korean sunscreens",
        exploreLabelBn: "দেখুন: কোরিয়ান সানস্ক্রিন",
        exploreHref: "/category/sunscreens",
      },
      {
        id: "ch5-l2",
        number: "02",
        title: "What is skin purging vs a skin breakout?",
        titleBn: "স্কিন পার্জ বনাম সাধারণ ব্রেকআউটের পার্থক্য কী?",
        lead: "Purging happens only when cell-turnover actives (BHA, AHA, retinol) bring hidden micro-clogs to the surface faster.",
        leadBn: "BHA, AHA বা রেটিনলের মতো অ্যাক্টিভ শুরু করলে ভেতরের জমে থাকা ব্রণ দ্রুত বের হয়ে আসাকে স্কিন পার্জ বলে।",
        body: "Purging occurs in your usual acne spots and clears within 4–6 weeks. A standard breakout or irritation happens in new areas from a moisturizer, sunscreen, or cleanser that doesn't suit your skin.",
        bodyBn: "পার্জ সাধারণত ৪–৬ সপ্তাহের মধ্যে কমে যায়। কিন্তু নতুন জায়গায় র‍্যাশ বা ব্রণ উঠলে সেটি প্রোডাক্টের রিঅ্যাকশন।",
        remember: [
          "Hydrators and sunscreens never cause 'purging' — if they break you out, stop them.",
          "Purging bumps heal much faster than regular pimples.",
          "Introduce only one new active product every 2 weeks.",
        ],
        rememberBn: [
          "ময়েশ্চারাইজার বা সানস্ক্রিন কখনো পার্জ ঘটায় না।",
          "পার্জের ব্রণ সাধারণ ব্রণের চেয়ে দ্রুত শুকিয়ে যায়।",
          "একসাথে একাধিক নতুন অ্যাক্টিভ প্রোডাক্ট শুরু করবেন না।",
        ],
        goodToKnow:
          "Always patch test new actives on your jawline for 48 hours before applying all over your face.",
        goodToKnowBn:
          "নতুন অ্যাক্টিভ মুখে লাগানোর আগে ৪৮ ঘণ্টা চোয়ালের পাশে প্যাচ টেস্ট করে নিন।",
        exploreLabel: "Explore: Gentle calming care",
        exploreLabelBn: "দেখুন: সুদিং কেয়ার",
        exploreHref: "/category/skin-care",
      },
    ],
  },
  {
    id: "ch-06",
    number: "06",
    title: "Seasonal & lifestyle skin concerns",
    titleBn: "মৌসুমি ও লাইফস্টাইল স্কিন কেয়ার",
    description:
      "Adapting your routine for humid monsoons, dry winters, sleep, and pollution.",
    descriptionBn:
      "বর্ষার আর্দ্রতা, শীতের শুষ্কতা, দূষণ ও ঘুমের সাথে মানানসই স্কিন রুটিন।",
    lessonCount: 10,
    lessons: [
      {
        id: "ch6-l1",
        number: "01",
        title: "What happens when you skip moisturizer?",
        titleBn: "ময়েশ্চারাইজার ব্যবহার না করলে কী হয়?",
        lead: "Skipping moisturizer weakens your outer barrier, causing tightness, flakiness, dullness, and rebound oil production.",
        leadBn: "ময়েশ্চারাইজার না লাগালে ত্বকের সুরক্ষা স্তর দুর্বল হয়ে যায় এবং ত্বক নিস্তেজ ও অতিরিক্ত তৈলাক্ত হয়ে পড়ে।",
        body: "Even in humid weather, air conditioning and gentle cleansing deplete water from the skin. A breathable gel-cream keeps skin smooth and balanced.",
        bodyBn: "গরমেও এসি ও ফেসওয়াশ ব্যবহারে ত্বকের পানি কমে যায়। তাই হালকা জেল ময়েশ্চারাইজার প্রতিদিন জরুরি।",
        remember: [
          "Dehydrated skin shows fine lines faster.",
          "Oily skin compensates for dryness by producing extra sebum.",
          "Choose gel in summer and ceramide cream in winter.",
        ],
        rememberBn: [
          "পানিশূন্য ত্বকে ফাইন লাইনস দ্রুত স্পষ্ট হয়।",
          "শুষ্কতার কারণে তৈলাক্ত ত্বক আরও বেশি তেল ছাড়ে।",
          "গরমে জেল ও শীতে সেরামাইড ক্রিম ব্যবহার করুন।",
        ],
        goodToKnow:
          "Nighttime is when skin loses the most water (transepidermal water loss) — never skip evening moisturizer.",
        goodToKnowBn:
          "রাতে ঘুমের সময় ত্বক সবচেয়ে বেশি আর্দ্রতা হারায়, তাই রাতে ময়েশ্চারাইজার বাদ দেবেন না।",
        exploreLabel: "Explore: Daily moisturizers",
        exploreLabelBn: "দেখুন: ডেইলি ময়েশ্চারাইজার",
        exploreHref: "/category/moisturizers",
      },
    ],
  },
  {
    id: "ch-07",
    number: "07",
    title: "Korean & Japanese skincare",
    titleBn: "কোরিয়ান ও জাপানিজ স্কিনকেয়ার",
    description:
      "Why K-Beauty and J-Beauty focus on barrier health, hydration layers, and sun care.",
    descriptionBn:
      "কেন কোরিয়ান ও জাপানিজ স্কিনকেয়ার ব্যারিয়ার সুরক্ষা ও হাইড্রেশনের ওপর জোর দেয়।",
    lessonCount: 10,
    lessons: [
      {
        id: "ch7-l1",
        number: "01",
        title: "Korean skincare vs Japanese skincare: what's the difference?",
        titleBn: "কোরিয়ান স্কিনকেয়ার বনাম জাপানিজ স্কিনকেয়ারের পার্থক্য কী?",
        lead: "Both prioritize gentle barrier care and daily UV protection, but K-Beauty loves innovative botanical actives while J-Beauty focuses on minimalist, ultra-reliable staples.",
        leadBn: "উভয়ই স্কিন ব্যারিয়ার ও সান প্রোটেকশনকে গুরুত্ব দেয়; কোরিয়ান রুটিন ইনোভেটিভ অ্যাক্টিভসে সমৃদ্ধ, আর জাপানিজ রুটিন সহজ ও মিনিমালিস্ট।",
        body: "K-Beauty brings trending ingredients like Centella, Snail Mucin, Heartleaf, and Rice Extract. J-Beauty excels at silky oil cleansers, watery lotions, and sweat-resistant sunscreens. Combining the best of both gives Bangladeshi skin healthy, lasting glow.",
        bodyBn: "কোরিয়ান প্রোডাক্টে সেন্টেলা, স্নেইল মিউসিন ও রাইস এক্সট্র্যাক্ট জনপ্রিয়, অন্যদিকে জাপানিজ সানস্ক্রিন ও ক্লিনজিং অয়েল অতুলনীয়।",
        remember: [
          "You don't need 10 steps — 3–4 well-chosen K-Beauty products are enough.",
          "Cleanser + Hydrating Serum + Moisturizer + SPF covers 90% of skin goals.",
          "Always verify authenticity when buying imported K-Beauty in Bangladesh.",
        ],
        rememberBn: [
          "১০ ধাপের দরকার নেই—সঠিক ৩–৪টি প্রোডাক্টই যথেষ্ট।",
          "ক্লিনজার + সিরাম + ময়েশ্চারাইজার + সানস্ক্রিন হলো মূল রুটিন।",
          "বাংলাদেশে সবসময় বিশ্বস্ত শপ থেকে আসল প্রোডাক্ট কিনুন।",
        ],
        goodToKnow:
          "BBQ K Shop imports 100% genuine Korean and Japanese skincare directly from authorized suppliers.",
        goodToKnowBn:
          "BBQ K Shop সরাসরি অনুমোদিত সরবরাহকারীর কাছ থেকে ১০০% আসল কোরিয়ান ও জাপানিজ স্কিনকেয়ার আনে।",
        exploreLabel: "Explore: Authentic K-Beauty",
        exploreLabelBn: "দেখুন: অথেনটিক কে-বিউটি",
        exploreHref: "/products",
      },
    ],
  },
];
