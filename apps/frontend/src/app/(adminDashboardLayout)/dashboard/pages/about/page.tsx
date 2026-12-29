"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ExternalLink, Plus, ShieldCheck, Truck, Undo2, Wallet } from "lucide-react";
import { CmsToggle } from "../_components/WebPageUi";

interface FeatureItem {
  id: string;
  title: string;
  description: string;
  enabled: boolean;
}

interface StatItem {
  id: string;
  value: string;
  label: string;
}

interface ExpertItem {
  id: string;
  name: string;
  role: string;
  bio: string;
}

const FEATURE_ICONS = [ShieldCheck, Wallet, Truck, Undo2];

export default function AdminAboutPage() {
  const [pageTitle, setPageTitle] = useState("About Us");
  const [subtitle, setSubtitle] = useState(
    "Authentic Korean Skincare in Bangladesh",
  );
  const [description, setDescription] = useState(
    "BBQ K Shop is your trusted destination for 100% authentic Korean skincare products in Bangladesh. Every product is sourced directly from Korea and checked by our own team before it reaches your door.",
  );

  const [storyTitle, setStoryTitle] = useState("How BBQ K Shop Started");
  const [storyText, setStoryText] = useState(
    "What began as a small effort to bring genuine K-beauty to Dhaka is now one of the most loved skincare stores in the country — trusted by 50,000+ happy customers.",
  );

  const [features, setFeatures] = useState<FeatureItem[]>([
    {
      id: "f1",
      title: "100% Authentic Products",
      description: "Sourced directly from Korea, verified genuine",
      enabled: true,
    },
    {
      id: "f2",
      title: "Cash on Delivery",
      description: "Pay at your doorstep, anywhere in Bangladesh",
      enabled: true,
    },
    {
      id: "f3",
      title: "Nationwide Delivery",
      description: "Fast delivery to all 64 districts",
      enabled: true,
    },
    {
      id: "f4",
      title: "Easy Returns",
      description: "Damaged or wrong item? Report within 7 working days",
      enabled: true,
    },
  ]);

  const [numbers, setNumbers] = useState<StatItem[]>([
    { id: "n1", value: "50,000+", label: "Happy Customers" },
    { id: "n2", value: "4.8 / 5", label: "Average Rating" },
    { id: "n3", value: "64", label: "Districts Covered" },
    { id: "n4", value: "3,000+", label: "Verified Reviews" },
  ]);

  const [mission, setMission] = useState(
    "To make 100% authentic Korean skincare accessible to everyone in Bangladesh — genuine products, honest prices and guidance you can trust.",
  );
  const [vision, setVision] = useState(
    "To become the most trusted beauty destination in Bangladesh, where no customer ever has to worry about fake products again.",
  );

  const [experts, setExperts] = useState<ExpertItem[]>([
    {
      id: "ex1",
      name: "Farzana Rahman",
      role: "Managing Director, BBQ K Shop",
      bio: "10+ years of experience in skincare and beauty care. She personally guides customers to build the right routine for their skin type and concerns.",
    },
    {
      id: "ex2",
      name: "Ayesha Siddiqua",
      role: "Skin Care Specialist",
      bio: "Certified beauty consultant with 6+ years of experience in Korean skincare. She leads the free skin consultation sessions at BBQ K Shop.",
    },
  ]);

  const [headOffice, setHeadOffice] = useState(
    "House 52, Road 3A, Dhanmondi, Dhaka 1209",
  );
  const [phone, setPhone] = useState("+880 1755-6465496");
  const [email, setEmail] = useState("bbqkshop@gmail.com");
  const [hours, setHours] = useState("Sat – Thu, 10:00 AM – 9:00 PM");

  const [facebook, setFacebook] = useState("facebook.com/bbqkshop");
  const [instagram, setInstagram] = useState("instagram.com/bbqkshop");
  const [youtube, setYoutube] = useState("youtube.com/@bbqkshop");

  const [status, setStatus] = useState("Published");
  const [showFooter, setShowFooter] = useState(true);
  const [showMainMenu, setShowMainMenu] = useState(false);
  const [metaTitle, setMetaTitle] = useState("About Us — BBQ K Shop");
  const [metaDesc, setMetaDesc] = useState(
    "Learn about BBQ K Shop — your trusted store for authentic Korean skincare in Bangladesh.",
  );
  const [toast, setToast] = useState<string | null>(null);

  const showNotice = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-[22px] font-semibold leading-normal text-[#292129] sm:text-[24px]">
            About Us
          </h1>
          <p className="text-[13px] font-normal text-[#6B616B] sm:text-[14px]">
            Manage your storefront About Us page content
          </p>
        </div>

        <Link
          href="/about"
          target="_blank"
          className="inline-flex h-[38px] items-center gap-2 self-start rounded-[8px] border border-[#C7B8C1] bg-white px-[15px] text-[13px] font-semibold text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080] sm:self-auto"
        >
          <ExternalLink className="size-3.5" />
          View Page
        </Link>
      </header>

      {toast && (
        <div
          role="status"
          className="rounded-[10px] border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-3 text-[13.5px] font-medium text-[#15803D]"
        >
          {toast}
        </div>
      )}

      <div className="grid grid-cols-1 items-start gap-[20px] xl:grid-cols-[minmax(0,764fr)_minmax(300px,340fr)]">
        {/* Left Main Content */}
        <div className="flex flex-col gap-[20px]">
          {/* Page Content */}
          <section className="flex flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px] sm:p-[22px]">
            <h2 className="text-[16px] font-semibold text-[#292129]">
              Page Content
            </h2>

            <label className="flex flex-col gap-[7px]">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Page Title
              </span>
              <input
                value={pageTitle}
                onChange={(e) => setPageTitle(e.target.value)}
                className="h-[44px] rounded-[8px] border border-[#E7DEE3] px-[14px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-[7px]">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Subtitle
              </span>
              <input
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                className="h-[44px] rounded-[8px] border border-[#E7DEE3] px-[14px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-[7px]">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Description
              </span>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full resize-none rounded-[8px] border border-[#E7DEE3] px-[14px] py-[12px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>
          </section>

          {/* Our Story */}
          <section className="flex flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px] sm:p-[22px]">
            <h2 className="text-[16px] font-semibold text-[#292129]">
              Our Story
            </h2>

            <label className="flex flex-col gap-[7px]">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Story Title
              </span>
              <input
                value={storyTitle}
                onChange={(e) => setStoryTitle(e.target.value)}
                className="h-[44px] rounded-[8px] border border-[#E7DEE3] px-[14px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-[7px]">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Story Text
              </span>
              <textarea
                rows={3}
                value={storyText}
                onChange={(e) => setStoryText(e.target.value)}
                className="w-full resize-none rounded-[8px] border border-[#E7DEE3] px-[14px] py-[12px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>

            <div className="flex flex-col gap-[8px]">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Cover Image
              </span>
              <div className="overflow-hidden rounded-[10px] border border-[#E7DEE3] bg-[#FCE7F1]">
                <img
                  src="/images/categories/make-up.jpg"
                  alt="About Us Cover"
                  width={720}
                  height={200}
                  className="h-[190px] w-full object-cover"
                />
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => showNotice("Cover image selector opened.")}
                  className="h-[34px] cursor-pointer rounded-[8px] border border-[#C7B8C1] bg-white px-[14px] text-[12.5px] font-semibold text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
                >
                  Change Image
                </button>
                <span className="text-[11.5px] text-[#9E8C99]">
                  Recommended size: 1200 × 600 px
                </span>
              </div>
            </div>
          </section>

          {/* Why Choose Us */}
          <section className="flex flex-col gap-[14px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px] sm:p-[22px]">
            <h2 className="text-[16px] font-semibold text-[#292129]">
              Why Choose Us
            </h2>

            {features.map((feat, idx) => {
              const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length]!;
              return (
                <div
                  key={feat.id}
                  className="flex flex-col gap-[12px] rounded-[10px] border border-[#E7DEE3] bg-[#FDF7FA] p-[14px]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="flex size-[28px] items-center justify-center rounded-[7px] bg-[#FFE6F2] text-[#FF0080]">
                        <Icon className="size-3.5" />
                      </span>
                      <span className="text-[13px] font-semibold text-[#292129]">
                        Feature {idx + 1}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setFeatures((prev) =>
                          prev.filter((f) => f.id !== feat.id),
                        )
                      }
                      className="cursor-pointer rounded-[6px] border border-[#FECACA] bg-white px-2.5 py-1 text-[11.5px] font-medium text-[#F04438] hover:bg-[#FEF2F2]"
                    >
                      Remove
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
                    <input
                      value={feat.title}
                      onChange={(e) =>
                        setFeatures((prev) =>
                          prev.map((f) =>
                            f.id === feat.id ? { ...f, title: e.target.value } : f,
                          ),
                        )
                      }
                      placeholder="Title"
                      className="h-[40px] rounded-[8px] border border-[#E7DEE3] bg-white px-3 text-[13px] focus:border-[#FF0080] focus:outline-none"
                    />
                    <input
                      value={feat.description}
                      onChange={(e) =>
                        setFeatures((prev) =>
                          prev.map((f) =>
                            f.id === feat.id
                              ? { ...f, description: e.target.value }
                              : f,
                          ),
                        )
                      }
                      placeholder="Description"
                      className="h-[40px] rounded-[8px] border border-[#E7DEE3] bg-white px-3 text-[13px] focus:border-[#FF0080] focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[12px] text-[#6B616B]">
                      Show on Website
                    </span>
                    <CmsToggle
                      checked={feat.enabled}
                      onChange={(next) =>
                        setFeatures((prev) =>
                          prev.map((f) =>
                            f.id === feat.id ? { ...f, enabled: next } : f,
                          ),
                        )
                      }
                      label={`Toggle feature ${idx + 1}`}
                    />
                  </div>
                </div>
              );
            })}

            <button
              type="button"
              onClick={() =>
                setFeatures((prev) => [
                  ...prev,
                  {
                    id: `f-${Date.now()}`,
                    title: "",
                    description: "",
                    enabled: true,
                  },
                ])
              }
              className="flex h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-[8px] bg-[#FFF0F6] text-[13px] font-semibold text-[#FF0080] hover:bg-[#FFE3F0]"
            >
              <Plus className="size-4" />
              Add Feature
            </button>
          </section>

          {/* Our Numbers */}
          <section className="flex flex-col gap-[14px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px] sm:p-[22px]">
            <h2 className="text-[16px] font-semibold text-[#292129]">
              Our Numbers
            </h2>

            <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
              {numbers.map((num, idx) => (
                <div
                  key={num.id}
                  className="flex flex-col gap-[10px] rounded-[10px] border border-[#F5D0E0] bg-[#FFF5F9] p-[14px]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase text-[#FF0080]">
                      Stat {idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setNumbers((prev) => prev.filter((n) => n.id !== num.id))
                      }
                      className="cursor-pointer text-[11px] font-medium text-[#F04438] hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                  <input
                    value={num.value}
                    onChange={(e) =>
                      setNumbers((prev) =>
                        prev.map((n) =>
                          n.id === num.id ? { ...n, value: e.target.value } : n,
                        ),
                      )
                    }
                    placeholder="Value"
                    className="h-[38px] rounded-[8px] border border-[#E7DEE3] bg-white px-3 text-[13px] font-semibold focus:border-[#FF0080] focus:outline-none"
                  />
                  <input
                    value={num.label}
                    onChange={(e) =>
                      setNumbers((prev) =>
                        prev.map((n) =>
                          n.id === num.id ? { ...n, label: e.target.value } : n,
                        ),
                      )
                    }
                    placeholder="Label"
                    className="h-[38px] rounded-[8px] border border-[#E7DEE3] bg-white px-3 text-[13px] focus:border-[#FF0080] focus:outline-none"
                  />
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                setNumbers((prev) => [
                  ...prev,
                  { id: `n-${Date.now()}`, value: "", label: "" },
                ])
              }
              className="flex h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-[8px] bg-[#FFF0F6] text-[13px] font-semibold text-[#FF0080] hover:bg-[#FFE3F0]"
            >
              <Plus className="size-4" />
              Add Number
            </button>
          </section>

          {/* Mission & Vision */}
          <section className="flex flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px] sm:p-[22px]">
            <h2 className="text-[16px] font-semibold text-[#292129]">
              Mission &amp; Vision
            </h2>
            <label className="flex flex-col gap-[7px]">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Our Mission
              </span>
              <textarea
                rows={2}
                value={mission}
                onChange={(e) => setMission(e.target.value)}
                className="w-full resize-none rounded-[8px] border border-[#E7DEE3] px-[14px] py-[12px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-[7px]">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Our Vision
              </span>
              <textarea
                rows={2}
                value={vision}
                onChange={(e) => setVision(e.target.value)}
                className="w-full resize-none rounded-[8px] border border-[#E7DEE3] px-[14px] py-[12px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>
          </section>

          {/* Meet Our Expert */}
          <section className="flex flex-col gap-[14px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px] sm:p-[22px]">
            <h2 className="text-[16px] font-semibold text-[#292129]">
              Meet Our Expert
            </h2>
            {experts.map((expert, idx) => (
              <div
                key={expert.id}
                className="flex flex-col gap-[12px] rounded-[10px] border border-[#E7DEE3] bg-[#FDF7FA] p-[14px]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-semibold text-[#292129]">
                    Expert {idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setExperts((prev) =>
                        prev.filter((ex) => ex.id !== expert.id),
                      )
                    }
                    className="cursor-pointer rounded-[6px] border border-[#FECACA] bg-white px-2.5 py-1 text-[11.5px] font-medium text-[#F04438] hover:bg-[#FEF2F2]"
                  >
                    Remove
                  </button>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row">
                  <img
                    src="/images/admin/admin-avatar.png"
                    alt={expert.name}
                    width={96}
                    height={110}
                    className="h-[110px] w-[96px] shrink-0 rounded-[10px] object-cover"
                  />
                  <div className="flex min-w-0 flex-1 flex-col gap-2.5">
                    <input
                      value={expert.name}
                      onChange={(e) =>
                        setExperts((prev) =>
                          prev.map((ex) =>
                            ex.id === expert.id
                              ? { ...ex, name: e.target.value }
                              : ex,
                          ),
                        )
                      }
                      placeholder="Expert Name"
                      className="h-[38px] rounded-[8px] border border-[#E7DEE3] bg-white px-3 text-[13px] focus:border-[#FF0080] focus:outline-none"
                    />
                    <input
                      value={expert.role}
                      onChange={(e) =>
                        setExperts((prev) =>
                          prev.map((ex) =>
                            ex.id === expert.id
                              ? { ...ex, role: e.target.value }
                              : ex,
                          ),
                        )
                      }
                      placeholder="Role"
                      className="h-[38px] rounded-[8px] border border-[#E7DEE3] bg-white px-3 text-[13px] focus:border-[#FF0080] focus:outline-none"
                    />
                  </div>
                </div>

                <textarea
                  rows={2}
                  value={expert.bio}
                  onChange={(e) =>
                    setExperts((prev) =>
                      prev.map((ex) =>
                        ex.id === expert.id
                          ? { ...ex, bio: e.target.value }
                          : ex,
                      ),
                    )
                  }
                  placeholder="Short Bio"
                  className="w-full resize-none rounded-[8px] border border-[#E7DEE3] bg-white px-3 py-2 text-[13px] focus:border-[#FF0080] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => showNotice("Expert photo picker opened.")}
                  className="h-[34px] cursor-pointer self-start rounded-[8px] border border-[#C7B8C1] bg-white px-3.5 text-[12px] font-semibold text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
                >
                  Change Photo
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={() =>
                setExperts((prev) => [
                  ...prev,
                  { id: `ex-${Date.now()}`, name: "", role: "", bio: "" },
                ])
              }
              className="flex h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-[8px] bg-[#FFF0F6] text-[13px] font-semibold text-[#FF0080] hover:bg-[#FFE3F0]"
            >
              <Plus className="size-4" />
              Add Expert
            </button>
          </section>

          {/* Contact Information & Social Links */}
          <section className="flex flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px] sm:p-[22px]">
            <h2 className="text-[16px] font-semibold text-[#292129]">
              Contact Information
            </h2>
            <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
              {[
                { label: "Head Office", val: headOffice, set: setHeadOffice },
                { label: "Phone", val: phone, set: setPhone },
                { label: "Email", val: email, set: setEmail },
                { label: "Opening Hours", val: hours, set: setHours },
              ].map((field) => (
                <label key={field.label} className="flex flex-col gap-[6px]">
                  <span className="text-[12px] font-medium text-[#292129]">
                    {field.label}
                  </span>
                  <input
                    value={field.val}
                    onChange={(e) => field.set(e.target.value)}
                    className="h-[42px] rounded-[8px] border border-[#E7DEE3] px-3 text-[13px] focus:border-[#FF0080] focus:outline-none"
                  />
                </label>
              ))}
            </div>

            <div className="h-px w-full bg-[#F0E7EC]" />

            <h3 className="text-[15px] font-semibold text-[#292129]">
              Social Links
            </h3>
            <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-3">
              {[
                { label: "Facebook", val: facebook, set: setFacebook },
                { label: "Instagram", val: instagram, set: setInstagram },
                { label: "YouTube", val: youtube, set: setYoutube },
              ].map((field) => (
                <label key={field.label} className="flex flex-col gap-[6px]">
                  <span className="text-[12px] font-medium text-[#292129]">
                    {field.label}
                  </span>
                  <input
                    value={field.val}
                    onChange={(e) => field.set(e.target.value)}
                    className="h-[42px] rounded-[8px] border border-[#E7DEE3] px-3 text-[13px] focus:border-[#FF0080] focus:outline-none"
                  />
                </label>
              ))}
            </div>
          </section>
        </div>

        {/* Right Sticky Rail */}
        <div className="flex flex-col gap-[18px] xl:sticky xl:top-[28px]">
          <section className="flex flex-col gap-[14px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
            <h2 className="text-[16px] font-semibold text-[#292129]">
              Status &amp; Visibility
            </h2>
            <label className="flex flex-col gap-[6px]">
              <span className="text-[12px] font-medium text-[#292129]">
                Status
              </span>
              <div className="relative">
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="h-[42px] w-full cursor-pointer appearance-none rounded-[8px] border border-[#E7DEE3] bg-white pl-3 pr-9 text-[13px] focus:border-[#FF0080] focus:outline-none"
                >
                  <option value="Published">Published</option>
                  <option value="Draft">Draft</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#9E8C99]" />
              </div>
            </label>
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-[#292129]">Show in Footer Menu</span>
              <CmsToggle
                checked={showFooter}
                onChange={setShowFooter}
                label="Show in Footer Menu"
              />
            </div>
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-[#292129]">Show in Main Menu</span>
              <CmsToggle
                checked={showMainMenu}
                onChange={setShowMainMenu}
                label="Show in Main Menu"
              />
            </div>
          </section>

          <section className="flex flex-col gap-[12px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
            <h2 className="text-[16px] font-semibold text-[#292129]">
              Page Info
            </h2>
            <dl className="flex flex-col gap-2.5 text-[13px]">
              <div className="flex justify-between">
                <dt className="text-[#9E8C99]">Last Updated</dt>
                <dd className="font-semibold text-[#292129]">2 Dec 2026</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#9E8C99]">Page Views</dt>
                <dd className="font-semibold text-[#292129]">1,240</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#9E8C99]">Created On</dt>
                <dd className="font-semibold text-[#292129]">14 Mar 2025</dd>
              </div>
            </dl>
          </section>

          <section className="flex flex-col gap-[14px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
            <h2 className="text-[16px] font-semibold text-[#292129]">
              SEO Settings
            </h2>
            <label className="flex flex-col gap-[6px]">
              <span className="text-[12px] font-medium text-[#292129]">
                Meta Title
              </span>
              <input
                value={metaTitle}
                onChange={(e) => setMetaTitle(e.target.value)}
                className="h-[42px] rounded-[8px] border border-[#E7DEE3] px-3 text-[13px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-[6px]">
              <span className="text-[12px] font-medium text-[#292129]">
                Meta Description
              </span>
              <textarea
                rows={3}
                value={metaDesc}
                onChange={(e) => setMetaDesc(e.target.value)}
                className="w-full resize-none rounded-[8px] border border-[#E7DEE3] px-3 py-2 text-[13px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>
          </section>

          <button
            type="button"
            onClick={() => showNotice("About Us page changes saved!")}
            className="h-[44px] w-full cursor-pointer rounded-[10px] bg-[#FF0080] text-[14px] font-semibold text-white hover:bg-[#E00070]"
          >
            Save Changes
          </button>

          <Link
            href="/about"
            target="_blank"
            className="inline-flex h-[44px] w-full items-center justify-center rounded-[10px] border border-[#C7B8C1] bg-white text-[14px] font-semibold text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
          >
            Preview
          </Link>
        </div>
      </div>
    </div>
  );
}
