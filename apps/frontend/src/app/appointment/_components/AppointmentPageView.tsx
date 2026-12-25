"use client";

import { useState } from "react";
import {
  INITIAL_APPOINTMENT_FORM,
  type AppointmentFormState,
} from "./appointmentData";
import { AppointmentForm } from "./AppointmentForm";
import { AppointmentSuccessView } from "./AppointmentSuccessView";

export default function AppointmentPageView() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<AppointmentFormState>(
    INITIAL_APPOINTMENT_FORM,
  );
  const [bookingId, setBookingId] = useState("CON-300412");

  function handleUpdate(patch: Partial<AppointmentFormState>) {
    setFormData((prev) => ({ ...prev, ...patch }));
  }

  function handleClear() {
    setFormData(INITIAL_APPOINTMENT_FORM);
    setSubmitted(false);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handleSubmit() {
    setBookingId(`CON-${Math.floor(100000 + Math.random() * 900000)}`);
    setSubmitted(true);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <div className="bg-[#FDF8FA] py-6 sm:py-10">
      <div className="mx-auto w-full max-w-[740px] px-4 sm:px-6">
        {!submitted ? (
          <AppointmentForm
            formData={formData}
            onUpdate={handleUpdate}
            onSubmit={handleSubmit}
            onClear={handleClear}
          />
        ) : (
          <AppointmentSuccessView
            formData={formData}
            bookingId={bookingId}
            onReset={handleClear}
          />
        )}
      </div>
    </div>
  );
}
