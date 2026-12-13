import Image from "next/image";
import Link from "next/link";

const WHY_CONDITIONER_POINTS = [
  "চুলের ভিতরের আর্দ্রতা ধরে রাখে",
  "ক্ষতিগ্রস্ত হেয়ার ফাইবার রিপেয়ার করে",
  "চুল পড়া কমাতে সাহায্য করে",
  "ফ্রিজি হেয়ার কন্ট্রোল করে",
  "চুলকে সিল্কি ও শাইনি করে",
];

interface ConditionerSection {
  num: number;
  heading: string;
  subtitle: string;
  shortBenefits: string[];
  productName: string;
  productDesc: string;
  detailedBenefits: { title: string; desc: string }[];
  closingNote: string;
}

const CONDITIONER_SECTIONS: ConditionerSection[] = [
  {
    num: 1,
    heading: "Deep Moisturizing Conditioner",
    subtitle: "এই ধরনের conditioner শুষ্ক চুলে গভীরভাবে আর্দ্রতা যোগ করে",
    shortBenefits: ["Intense hydration", "Frizz control", "Smooth finish"],
    productName: "Miseen & Scene super rich conditioner",
    productDesc:
      "এই conditioner টি বিশেষভাবে তৈরি করা হয়েছে শুষ্ক, রুক্ষ এবং ড্যামেজড চুলকে গভীরভাবে পুষ্টি ও আর্দ্রতা দেওয়ার জন্য। এটি চুলের ভেতরে আর্দ্রতা ধরে রেখে চুলকে আরও নরম, মসৃণ এবং স্বাস্থ্যকর করে তোলে।",
    detailedBenefits: [
      {
        title: "Intense Hydration:",
        desc: "চুলের গভীরে গিয়ে দীর্ঘস্থায়ী আর্দ্রতা যোগ করে, ফলে চুল শুষ্ক থাকে না",
      },
      {
        title: "Frizz Control:",
        desc: "ফ্রিজি ও উড়ন্ত চুল নিয়ন্ত্রণ করে চুলকে সহজে ম্যানেজেবল করে",
      },
      {
        title: "Smooth Finish:",
        desc: "চুলকে দেয় সিল্কি, সফট এবং শাইনিং ফিনিশ, যা হেয়ারকে আরও সুন্দর দেখায়",
      },
      {
        title: "Damage Care:",
        desc: "নিয়মিত ব্যবহারে ড্যামেজড চুল রিপেয়ার করতে সাহায্য করে।",
      },
      {
        title: "Healthy Shine:",
        desc: "চুলকে প্রাকৃতিক উজ্জ্বলতা ফিরিয়ে আনে।",
      },
    ],
    closingNote:
      "এটি এমন একটি পারফেক্ট conditioner যা প্রতিদিনের হেয়ার কেয়ার রুটিনে ব্যবহার করলে চুল আরও সফট, হেলদি এবং প্রফেশনাল ফিনিশ লুক পায়।",
  },
  {
    num: 2,
    heading: "Keratin Repair Conditioner",
    subtitle: "ক্ষতিগ্রস্ত চুল পুনরুদ্ধারে keratin খুবই কার্যকর।",
    shortBenefits: [
      "hair structure repair",
      "split end reduction",
      "stronger hair strands",
    ],
    productName: "Shiseido Fino Premium Touch Conditioner",
    productDesc:
      "এই ধরনের conditioner বিশেষভাবে তৈরি করা হয়েছে ক্ষতিগ্রস্ত, দুর্বল এবং ভাঙা চুল পুনরুদ্ধার করার জন্য। Keratin হলো চুলের প্রধান প্রোটিন, যা চুলের শক্তি ও গঠন ঠিক রাখতে সাহায্য করে। এটি চুলের গভীরে প্রবেশ করে ড্যামেজ রিপেয়ার করে এবং ধীরে ধীরে চুলকে আরও শক্ত, মসৃণ ও স্বাস্থ্যবান করে তোলে।",
    detailedBenefits: [
      {
        title: "Hair Structure Repair:",
        desc: "চুলের ভেতরের ক্ষতিগ্রস্ত গঠন মেরামত করে, ফলে চুল আরও শক্ত ও স্বাস্থ্যবান হয়।",
      },
      {
        title: "Split End Reduction:",
        desc: "চুলের ডগা ফেটে যাওয়া (split ends) কমাতে সাহায্য করে।",
      },
      {
        title: "Stronger Hair Strands:",
        desc: "চুলের প্রতিটি স্ট্র্যান্ডকে শক্তিশালী করে ভাঙা ও ঝরা কমায়।",
      },
      {
        title: "Smooth & Manageable Hair:",
        desc: "চুলকে সফট, মসৃণ এবং সহজে সেট করা যায় এমন করে তোলে।",
      },
      {
        title: "Deep Damage Recovery:",
        desc: "রঙ করা, হিট স্টাইলিং বা কেমিক্যাল ড্যামেজ হওয়া চুল পুনরুদ্ধারে সাহায্য করে।",
      },
    ],
    closingNote:
      "এটি একটি জনপ্রিয় Japanese keratin-based deep repair conditioner, যা ড্রাই ও ড্যামেজড হেয়ারকে সফট ও শাইনি করতে খুব ভালো কাজ করে।",
  },
  {
    num: 3,
    heading: "Argan Oil Conditioner",
    subtitle: "Argan oil হলো “liquid gold” for hair care।",
    shortBenefits: ["natural shine", "soft & silky hair", "heat damage repair"],
    productName: "Kerasys Argan Oil Conditioner Damage Repair",
    productDesc:
      "Argan oil কে অনেকেই “liquid gold” বলে কারণ এটি চুলের জন্য অত্যন্ত পুষ্টিকর এবং প্রাকৃতিকভাবে রিপেয়ারিং উপাদান হিসেবে কাজ করে। এই ধরনের conditioner শুষ্ক, রুক্ষ এবং ড্যামেজড চুলকে ভিতর থেকে পুষ্টি দিয়ে চুলকে আরও সফট, শাইনি এবং হেলদি করে তোলে।",
    detailedBenefits: [
      {
        title: "Natural Shine:",
        desc: "চুলে প্রাকৃতিক উজ্জ্বলতা (natural glow) ফিরিয়ে আনে এবং dull hair কে জীবন্ত দেখায়।",
      },
      {
        title: "Soft & Silky Hair:",
        desc: "চুলকে গভীরভাবে ময়েশ্চারাইজ করে সফট, সিল্কি এবং মসৃণ করে তোলে।",
      },
      {
        title: "Heat Damage Repair:",
        desc: "হেয়ার ড্রায়ার, স্ট্রেইটনার বা অন্যান্য heat styling এর কারণে হওয়া ক্ষতি কমাতে সাহায্য করে।",
      },
      {
        title: "Frizz Control:",
        desc: "ফ্রিজি ও রুক্ষ চুল নিয়ন্ত্রণ করে চুলকে সহজে ম্যানেজেবল করে তোলে।",
      },
      {
        title: "Deep Nourishment:",
        desc: "চুলের গোড়া থেকে আগা পর্যন্ত পুষ্টি দিয়ে হেয়ারকে শক্ত ও স্বাস্থ্যবান করে।",
      },
    ],
    closingNote:
      "এটি একটি জনপ্রিয় Korean conditioner যা আরগান অয়েলের সাহায্যে ড্যামেজড হেয়ার রিপেয়ার করে এবং চুলকে নরম ও শাইনি করে তোলে।",
  },
  {
    num: 4,
    heading: "Coconut Oil Conditioner",
    subtitle: "বাংলাদেশে খুব জনপ্রিয় এবং কার্যকর একটি natural solution।",
    shortBenefits: [
      "deep nourishment",
      "hair growth support",
      "scalp health improvement",
    ],
    productName: "Kerasys Coconut Oil Conditioner Repair Moist",
    productDesc:
      "Coconut oil হলো একটি খুবই জনপ্রিয় এবং প্রাকৃতিক হেয়ার কেয়ার উপাদান, বিশেষ করে বাংলাদেশে। এটি চুলের গভীরে পুষ্টি পৌঁছে দিয়ে চুলকে শক্ত, স্বাস্থ্যবান এবং মসৃণ করতে সাহায্য করে। নিয়মিত ব্যবহারে এটি চুলের রুক্ষতা কমায় এবং স্ক্যাল্পকে স্বাস্থ্যকর রাখে।",
    detailedBenefits: [
      {
        title: "Deep Nourishment:",
        desc: "চুলের গোড়া থেকে আগা পর্যন্ত গভীরভাবে পুষ্টি যোগায়, ফলে চুল আরও নরম ও হেলদি হয়।",
      },
      {
        title: "Hair Growth Support:",
        desc: "চুলের রুটকে শক্তিশালী করে নতুন চুল গজাতে এবং চুল পড়া কমাতে সাহায্য করে।",
      },
      {
        title: "Scalp Health Improvement:",
        desc: "স্ক্যাল্পে আর্দ্রতা বজায় রেখে খুশকি ও শুষ্কতা কমাতে সাহায্য করে।",
      },
      {
        title: "Frizz Control:",
        desc: "চুলকে মসৃণ ও সহজে ম্যানেজেবল করে তোলে।",
      },
      {
        title: "Damage Repair:",
        desc: "ড্যামেজড ও দুর্বল চুল ধীরে ধীরে রিপেয়ার করতে সাহায্য করে।",
      },
    ],
    closingNote:
      "এটি একটি Korean conditioner যা coconut oil এর পুষ্টিগুণ ব্যবহার করে চুলকে গভীরভাবে ময়েশ্চারাইজ ও রিপেয়ার করে, বিশেষ করে dry ও damaged hair এর জন্য খুব কার্যকর।",
  },
];

const USAGE_RULES = [
  {
    title: "শ্যাম্পু করার পর ব্যবহার করুন",
    desc: "আগে চুল ভালোভাবে শ্যাম্পু করে পরিষ্কার করে নিন, তারপর কন্ডিশনার লাগান।",
  },
  {
    title: "চুল হালকা পানি ঝরিয়ে নিন",
    desc: "চুল একেবারে ভেজা না রেখে একটু পানি ঝরিয়ে নিলে কন্ডিশনার ভালোভাবে কাজ করে।",
  },
  {
    title: "স্ক্যাল্পে নয়, শুধু চুলে লাগান",
    desc: "কন্ডিশনার কখনো মাথার ত্বকে (scalp) না লাগিয়ে শুধু চুলের মাঝখান থেকে শেষ পর্যন্ত লাগান।",
  },
  {
    title: "পরিমাণ ঠিক রাখুন",
    desc: "খুব বেশি না দিয়ে মাঝারি পরিমাণ ব্যবহার করুন, যাতে চুল ভারী না হয়ে যায়।",
  },
  {
    title: "২–৫ মিনিট রেখে দিন",
    desc: "কন্ডিশনার চুলে ভালোভাবে কাজ করার জন্য কিছু সময় (২ থেকে ৫ মিনিট) অপেক্ষা করুন।",
  },
  {
    title: "ভালোভাবে ধুয়ে ফেলুন",
    desc: "এরপর পরিষ্কার পানি দিয়ে পুরো কন্ডিশনার ধুয়ে ফেলুন, যেন কোনো residue না থাকে।",
  },
  {
    title: "সপ্তাহে ২–৩ বার ব্যবহার করুন",
    desc: "প্রতিদিন ব্যবহার না করে সপ্তাহে ২–৩ বার ব্যবহার করাই ভালো।",
  },
];

const DAMAGE_CAUSES = [
  "বেশি heat styling",
  "chemical treatment (color, rebonding)",
  "pollution & dust",
  "lack of nutrition",
  "improper hair care routine",
];

const BUYING_BENEFITS = [
  "100% authentic imported products",
  "safe skincare & haircare collection",
  "fast delivery in Bangladesh",
  "secure payment system",
  "affordable price in Bangladesh",
  "reliable customer service",
  "premium brands collection",
  "dry & damaged hair treatment solution",
];

const BLOG_FAQS = [
  {
    q: "Dry hair এর জন্য কোন conditioner best?",
    a: "Deep moisturizing এবং keratin based conditioner সবচেয়ে ভালো।",
  },
  {
    q: "Conditioner কি প্রতিদিন ব্যবহার করা যাবে?",
    a: "না, সাধারণত ২–৩ বার সপ্তাহে ব্যবহার করাই ভালো।",
  },
  {
    q: "Bangladesh এ best conditioner কোথায় পাওয়া যায়?",
    a: "BBQ K Shop এর মতো authentic online store থেকে কিনতে পারো।",
  },
  {
    q: "Conditioner কি hair fall কমায়?",
    a: "Indirectly কমায় কারণ এটি hair breakage reduce করে।",
  },
  {
    q: "Sulfate free conditioner কি ভালো?",
    a: "হ্যাঁ, এটি hair কে gentle care দেয় এবং long term damage কমায়।",
  },
];

export default function BlogArticleBody() {
  return (
    <article className="flex min-w-0 flex-1 flex-col gap-[28px]">
      {/* Intro */}
      <div className="flex flex-col gap-[12px]">
        <p className="text-[15px] font-normal leading-[1.6] text-[#6B616B] sm:text-[16px]">
          বর্তমান সময়ে বাংলাদেশের আবহাওয়া, ধুলাবালি, দূষণ, হিট স্টাইলিং এবং
          কেমিক্যাল ট্রিটমেন্টের কারণে চুল দ্রুত শুষ্ক ও ক্ষতিগ্রস্ত হয়ে যাচ্ছে।
          বিশেষ করে যারা নিয়মিত হেয়ার স্ট্রেইটনার, ড্রায়ার বা কালার ব্যবহার
          করেন, তাদের ক্ষেত্রে চুল ভেঙে যাওয়া, রুক্ষতা এবং স্প্লিট এন্ড খুবই
          সাধারণ সমস্যা।
        </p>
        <p className="text-[14.5px] font-normal leading-[1.4] text-[#333333]">
          এই সমস্যার সমাধানে একটি ভালো Conditioner অত্যন্ত গুরুত্বপূর্ণ।
        </p>
      </div>

      {/* Why Conditioner */}
      <section className="flex flex-col gap-[12px]">
        <h2 className="text-[20px] font-medium leading-[1.5] text-[#333333]">
          কেন Conditioner ব্যবহার করা জরুরি?
        </h2>
        <p className="text-[14px] font-normal text-[#6B616B]">
          একটি ভালো conditioner শুধু চুল নরম করে না, বরং—
        </p>
        <ul className="flex flex-col gap-[10px]">
          {WHY_CONDITIONER_POINTS.map((point) => (
            <li
              key={point}
              className="flex items-center gap-[8px] text-[14px] font-normal leading-[1.6] text-[#333333]/80"
            >
              <img
                src="/images/blogs/pink-flash.svg"
                alt=""
                width={20}
                height={20}
                className="size-[20px] shrink-0"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Best Conditioners Heading */}
      <section className="flex flex-col gap-[8px]">
        <h2 className="text-[20px] font-medium leading-[1.5] text-[#333333]">
          Best Conditioner for Dry &amp; Damaged Hair
        </h2>
        <p className="text-[14px] font-normal text-[#6B616B]">
          ২০২৬ সালে hair care trend অনুযায়ী যেসব conditioner সবচেয়ে বেশি
          কার্যকর
        </p>
      </section>

      {/* 1..4 Conditioner Sections */}
      {CONDITIONER_SECTIONS.map((sec) => (
        <section key={sec.num} className="flex flex-col gap-[16px]">
          <div className="flex flex-col gap-[8px]">
            <h3 className="text-[18px] font-medium text-[#211C21] sm:text-[20px]">
              {sec.num}. {sec.heading}
            </h3>
            <p className="text-[13.5px] font-normal leading-[1.5] text-[#6B616B] sm:text-[14px]">
              {sec.subtitle}
            </p>
          </div>

          <div className="flex flex-col gap-[8px]">
            <p className="text-[16px] font-medium text-[#333333]">Benefits :</p>
            <ul className="list-disc space-y-2 pl-6 text-[14px] text-[#333333]/80">
              {sec.shortBenefits.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-[12px]">
            <Link
              href="/category/hair-care"
              className="w-fit text-[16px] font-medium text-[#FF0080] underline"
            >
              {sec.productName}
            </Link>
            <p className="text-[13.5px] font-normal leading-[1.6] text-[#6B616B]">
              {sec.productDesc}
            </p>
          </div>

          <div className="flex flex-col gap-[10px]">
            <p className="text-[16px] font-medium text-[#333333]">Benefits :</p>
            <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.45] text-[#333333]/80">
              {sec.detailedBenefits.map((item) => (
                <li key={item.title}>
                  <span className="font-medium text-[#333333]">
                    {item.title}{" "}
                  </span>
                  <span>{item.desc}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-[13.5px] font-normal leading-[1.5] text-[#211C21]">
            {sec.closingNote}
          </p>
        </section>
      ))}

      {/* Mid-Article Banner Image */}
      <div className="relative aspect-[824/430] w-full overflow-hidden rounded-[16px] bg-[#F2E5EB]">
        <Image
          src="/images/blogs/blog-hero.png"
          alt="Hair care conditioner application"
          fill
          sizes="(max-width: 1024px) 100vw, 824px"
          className="object-cover"
        />
      </div>

      {/* Conditioner Usage Guide */}
      <section className="flex flex-col gap-[14px]">
        <h2 className="text-[20px] font-medium text-[#211C21]">
          Conditioner ব্যবহারের সঠিক নিয়ম
        </h2>
        <p className="text-[13.5px] font-normal leading-[1.5] text-[#6B616B]">
          অনেকেই conditioner ব্যবহার করে কিন্তু সঠিক নিয়ম জানে না।
        </p>

        <div className="flex flex-col gap-[10px]">
          {USAGE_RULES.map((rule) => (
            <p
              key={rule.title}
              className="text-[14.5px] leading-[1.5] text-[#333333]/80 sm:text-[15px]"
            >
              <span className="font-medium text-[#211C21]">{rule.title} </span>
              <span>— {rule.desc}</span>
            </p>
          ))}
        </div>

        <p className="text-[13.5px] font-normal leading-[1.5] text-[#6B616B]">
          এই নিয়মগুলো ছেলে-মেয়ে দুইজনের জন্যই প্রায় একই। কারণ কন্ডিশনার কাজ
          করে চুলের উপর (hair shaft) — লিঙ্গের উপর না। তবে ছোট কিছু পার্থক্য
          থাকতে পারে:
        </p>

        <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
          <div className="rounded-[12px] bg-[#FFF6FA] px-[18px] py-[14px]">
            <p className="text-[14px] font-semibold text-[#211C21]">
              ছেলে (ছোট চুল)
            </p>
            <p className="mt-[6px] text-[12.5px] leading-[1.45] text-[#6B616B]">
              অল্প কন্ডিশনার দিলেই যথেষ্ট, সাধারণত কম সময় লাগে।
            </p>
          </div>

          <div className="rounded-[12px] bg-[#FFF6FA] px-[18px] py-[14px]">
            <p className="text-[14px] font-semibold text-[#211C21]">
              মেয়ে (লম্বা চুল)
            </p>
            <p className="mt-[6px] text-[12.5px] leading-[1.45] text-[#6B616B]">
              একটু বেশি কন্ডিশনার লাগতে পারে এবং ডগায় বেশি ফোকাস করতে হয়।
            </p>
          </div>
        </div>

        <div className="rounded-[8px] bg-[#FFEDF5] px-[20px] py-[16px]">
          <p className="text-[13px] font-medium leading-[1.5] text-[#211C21]">
            বেসিক নিয়ম একই থাকে: শ্যাম্পুর পর লাগানো, স্ক্যাল্পে না দেওয়া, ২–৫
            মিনিট রাখা, তারপর ধুয়ে ফেলা।
          </p>
        </div>
      </section>

      {/* Main Causes */}
      <section className="flex flex-col gap-[10px]">
        <h2 className="text-[20px] font-medium text-[#211C21]">
          Dry &amp; Damaged Hair এর মূল কারণ
        </h2>
        <ul className="flex flex-col gap-[8px]">
          {DAMAGE_CAUSES.map((cause) => (
            <li
              key={cause}
              className="flex items-center gap-2 text-[14px] leading-[1.5] text-[#211C21]"
            >
              <span className="font-medium text-[#FF0080]">•</span>
              <span>{cause}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Natural vs Chemical */}
      <section className="flex flex-col gap-[12px]">
        <h2 className="text-[20px] font-medium text-[#211C21]">
          Natural vs Chemical Conditioner কোনটা ভালো?
        </h2>

        <div className="flex flex-col gap-[8px]">
          <h3 className="text-[16px] font-medium text-[#211C21]">
            Natural Conditioner:
          </h3>
          <ul className="flex flex-col gap-[6px] text-[14px] text-[#211C21]">
            <li>
              <span className="font-medium text-[#FF0080]">• </span>safe for
              long term use
            </li>
            <li>
              <span className="font-medium text-[#FF0080]">• </span>less side
              effects
            </li>
            <li>
              <span className="font-medium text-[#FF0080]">• </span>gentle care
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-[8px]">
          <h3 className="text-[16px] font-medium text-[#211C21]">
            Chemical Conditioner:
          </h3>
          <ul className="flex flex-col gap-[6px] text-[14px] text-[#211C21]">
            <li>
              <span className="font-medium text-[#FF0080]">• </span>fast results
            </li>
            <li>
              <span className="font-medium text-[#FF0080]">• </span>intense
              repair
            </li>
            <li>
              <span className="font-medium text-[#FF0080]">• </span>salon-grade
              effect
            </li>
          </ul>
        </div>

        <div className="rounded-[8px] bg-[#FFF6FA] px-[20px] py-[14px]">
          <p className="text-[13.5px] font-semibold text-[#211C21]">
            Best result এর জন্য balance ব্যবহার ভালো
          </p>
        </div>
      </section>

      {/* Buying Guide */}
      <section className="flex flex-col gap-[10px]">
        <h2 className="text-[20px] font-medium text-[#211C21]">
          Bangladesh এ Best Conditioner কেনার গাইড
        </h2>
        <p className="text-[13.5px] font-normal leading-[1.5] text-[#6B616B]">
          বাংলাদেশে অনেক fake এবং low-quality product পাওয়া যায়। তাই
          authentic store থেকে কেনা খুব জরুরি। BBQ K Shop একটি trusted
          Bangladesh-based beauty store, যেখানে আপনি পাবেন:
        </p>
        <ul className="flex flex-col gap-[8px]">
          {BUYING_BENEFITS.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 text-[14px] leading-[1.5] text-[#211C21]"
            >
              <span className="font-medium text-[#1A9952]">✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ */}
      <section className="flex flex-col gap-[14px]">
        <h2 className="text-[20px] font-medium text-[#211C21]">FAQ</h2>
        <div className="flex flex-col gap-[14px]">
          {BLOG_FAQS.map((faq, idx) => (
            <div key={faq.q} className="flex flex-col gap-[4px]">
              <p className="text-[14.5px] font-semibold leading-[1.5] text-[#211C21]">
                <span className="font-medium text-[#FF0080]">{idx + 1}. </span>
                {faq.q}
              </p>
              <p className="text-[13.5px] font-normal leading-[1.5] text-[#6B616B]">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Conclusion */}
      <section className="flex flex-col gap-[12px]">
        <h2 className="text-[20px] font-medium text-[#211C21]">উপসংহার</h2>
        <p className="text-[13.5px] font-normal leading-[1.6] text-[#211C21]">
          Dry এবং damaged hair শুধু একটি cosmetic problem না — এটি proper care
          না নিলে আরও বড় hair damage তৈরি করতে পারে। তাই সঠিক Conditioner for
          Dry &amp; Damaged Hair ব্যবহার করা খুবই গুরুত্বপূর্ণ। যদি তুমি safe,
          authentic এবং effective solution চাও, তাহলে trusted store যেমন BBQ
          K Shop থেকে product বেছে নিতে পারো।
        </p>
      </section>
    </article>
  );
}
