"use client";

import { useState } from "react";
import {
  INITIAL_APPOINTMENT_FORM,
  type AppointmentFormState,
} from "./appointmentData";
import { AppointmentStepOne } from "./AppointmentStepOne";
import { AppointmentStepTwo } from "./AppointmentStepTwo";
import { AppointmentSuccessView } from "./AppointmentSuccessView";

export default function AppointmentPageView() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [formData, setFormData] = useState<AppointmentFormState>(
    INITIAL_APPOINTMENT_FORM,
  );
  const [bookingId, setBookingId] = useState("CON-300412");

  function handleUpdate(patch: Partial<AppointmentFormState>) {
    setFormData((prev) => ({ ...prev, ...patch }));
  }

  function handleClear() {
    setFormData(INITIAL_APPOINTMENT_FORM);
    setStep(1);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function goToStep(next: 1 | 2 | 3) {
    if (next === 3) {
      setBookingId(`CON-${Math.floor(100000 + Math.random() * 900000)}`);
    }
    setStep(next);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <div className="bg-[#FDF8FA] py-6 sm:py-10">
      <div className="mx-auto w-full max-w-[740px] px-4 sm:px-6">
        {step === 1 && (
          <AppointmentStepOne
            formData={formData}
            onUpdate={handleUpdate}
            onNext={() => goToStep(2)}
            onClear={handleClear}
          />
        )}

        {step === 2 && (
          <AppointmentStepTwo
            formData={formData}
            onUpdate={handleUpdate}
            onBack={() => goToStep(1)}
            onSubmit={() => goToStep(3)}
            onClear={handleClear}
          />
        )}

        {step === 3 && (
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
