"use client";

import { useState, type FormEvent } from "react";

const SUBJECT_OPTIONS = [
  "Order Query",
  "Product Inquiry",
  "Skin Consultation",
  "Delivery & Returns",
] as const;

export default function ContactFormCard() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState<string>("Order Query");
  const [message, setMessage] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setStatusMessage("Please fill in your name, phone number, and message.");
      return;
    }
    setStatusMessage(
      "Thank you! Your message has been sent. We will reply within 24 hours.",
    );
    setName("");
    setPhone("");
    setEmail("");
    setMessage("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full flex-1 flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px] sm:gap-[18px] sm:p-[28px]"
    >
      <h2 className="text-[16px] font-semibold leading-normal text-[#292129] sm:text-[18px]">
        Send Us a Message
      </h2>

      {/* Row 1: Name & Phone */}
      <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2">
        <div className="flex flex-col gap-[8px]">
          <label
            htmlFor="contact-name"
            className="text-[12px] font-medium leading-normal text-[#292129]"
          >
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="h-[46px] w-full rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13px] text-[#333333] placeholder:text-[#9E8C99] outline-none transition-colors focus:border-[#FF0080]"
          />
        </div>

        <div className="flex flex-col gap-[8px]">
          <label
            htmlFor="contact-phone"
            className="text-[12px] font-medium leading-normal text-[#292129]"
          >
            Phone Number *
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="01XXXXXXXXX"
            className="h-[46px] w-full rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13px] text-[#333333] placeholder:text-[#9E8C99] outline-none transition-colors focus:border-[#FF0080]"
          />
        </div>
      </div>

      {/* Row 2: Email & Subject */}
      <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2">
        <div className="flex flex-col gap-[8px]">
          <label
            htmlFor="contact-email"
            className="text-[12px] font-medium leading-normal text-[#292129]"
          >
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="h-[46px] w-full rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13px] text-[#333333] placeholder:text-[#9E8C99] outline-none transition-colors focus:border-[#FF0080]"
          />
        </div>

        <div className="flex flex-col gap-[8px]">
          <label
            htmlFor="contact-subject"
            className="text-[12px] font-medium leading-normal text-[#292129]"
          >
            Subject
          </label>
          <div className="relative">
            <select
              id="contact-subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="h-[46px] w-full appearance-none rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] pr-[38px] text-[13px] text-[#333333] outline-none transition-colors focus:border-[#FF0080]"
            >
              {SUBJECT_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <img
              src="/images/contact/chevron-down.svg"
              alt=""
              width={16}
              height={16}
              className="pointer-events-none absolute right-[14px] top-1/2 size-[16px] -translate-y-1/2"
            />
          </div>
        </div>
      </div>

      {/* Message */}
      <div className="flex flex-col gap-[8px]">
        <label
          htmlFor="contact-message"
          className="text-[12px] font-medium leading-normal text-[#292129]"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your message..."
          className="h-[96px] w-full resize-none rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] py-[12px] text-[13px] text-[#333333] placeholder:text-[#9E8C99] outline-none transition-colors focus:border-[#FF0080] sm:h-[110px]"
        />
      </div>

      {statusMessage && (
        <p className="rounded-[8px] bg-[#FDEFF6] px-3.5 py-2 text-[13px] font-medium text-[#FF0080]">
          {statusMessage}
        </p>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        className="inline-flex h-[48px] w-full items-center justify-center gap-[8px] rounded-[8px] bg-[#FF0080] text-[14px] font-semibold text-white transition-colors hover:bg-[#E60073] sm:w-[190px]"
      >
        <img
          src="/images/contact/send.svg"
          alt=""
          width={16}
          height={16}
          className="size-[16px]"
        />
        <span>Send Message</span>
      </button>
    </form>
  );
}
