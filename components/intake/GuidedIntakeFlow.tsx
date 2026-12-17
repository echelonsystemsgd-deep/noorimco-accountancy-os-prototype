"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  MessageCircle,
  Phone,
  RotateCcw,
} from "lucide-react";
import type { ProspectPrototypeConfig } from "@/types/prototype";
import { buildWhatsAppHref } from "@/lib/utils";

interface GuidedIntakeFlowProps {
  prospect: ProspectPrototypeConfig;
  preselectedService?: string | null;
  simulatorSummary?: string | null;
}

const CALLBACK_WINDOWS = [
  "Today (ASAP)",
  "Morning (09:00 to 12:00)",
  "Afternoon (12:00 to 17:00)",
  "Evening / Weekend",
];

export function GuidedIntakeFlow({
  prospect,
  preselectedService,
  simulatorSummary,
}: GuidedIntakeFlowProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [clientType, setClientType] = useState<string>(
    prospect.intakeConfig.clientTypes[0] ?? ""
  );
  const [selectedServices, setSelectedServices] = useState<string[]>(() =>
    preselectedService ? [preselectedService] : [prospect.services[0]?.intakePreset ?? ""]
  );
  const [scaleBand, setScaleBand] = useState<string>(
    prospect.intakeConfig.scaleOptions[1] ?? prospect.intakeConfig.scaleOptions[0] ?? ""
  );
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [callbackWindow, setCallbackWindow] = useState(CALLBACK_WINDOWS[0]);
  const [notes, setNotes] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!preselectedService) return;
    setSelectedServices((prev) =>
      prev.includes(preselectedService) ? prev : [...prev, preselectedService]
    );
  }, [preselectedService]);

  const toggleService = (label: string) => {
    setSelectedServices((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!fullName.trim() || !phone.trim()) {
      setErrorMsg("Please enter your name and phone number so we can prepare your brief.");
      return;
    }
    setErrorMsg(null);
    setSubmitted(true);
  };

  const feeHint =
    prospect.intakeConfig.feeHintByScale[scaleBand] ??
    "Transparent fixed-fee proposal confirmed following your free consultation.";

  const whatsappBrief = [
    `Hello ${prospect.firmName},`,
    `I completed the 60-second online enquiry brief:`,
    `- Profile: ${clientType}`,
    `- Services: ${selectedServices.length ? selectedServices.join(", ") : "General Consultation"}`,
    `- Scale: ${scaleBand}`,
    simulatorSummary ? `- Estimator Note: ${simulatorSummary}` : null,
    `- Name: ${fullName.trim()}`,
    `- Phone: ${phone.trim()}`,
    email.trim() ? `- Email: ${email.trim()}` : null,
    `- Preferred Callback: ${callbackWindow}`,
    notes.trim() ? `- Additional Note: ${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappHref = buildWhatsAppHref(prospect.whatsappDigits, whatsappBrief);

  return (
    <section
      id="intake"
      className="scroll-mt-20 py-12 sm:py-16 lg:py-20 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-3">
            60-Second Guided Enquiry
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-zinc-50 leading-[1.1] text-balance">
            Get Clear Next Steps & Fee Guidance in Under a Minute.
          </h2>
          <p className="mt-4 text-base text-zinc-300 leading-relaxed">
            Tell {prospect.shortName} what you need. We generate a structured
            enquiry brief with indicative fee guidance and one-tap WhatsApp or
            direct call handoff.
          </p>
        </div>

        <div className="rounded-3xl border border-white/[0.09] bg-[#0D1015] p-5 sm:p-8 lg:p-10 shadow-2xl">
          {simulatorSummary ? (
            <div className="mb-6 rounded-xl border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-4 py-3 text-xs sm:text-sm text-[var(--accent-soft)]">
              <span className="font-semibold text-zinc-100">
                Attached Estimator Scenario:{" "}
              </span>
              {simulatorSummary}
            </div>
          ) : null}

          {!submitted ? (
            <>
              {/* Step Indicator */}
              <div className="mb-8 space-y-2.5">
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { num: 1, label: "Your Profile" },
                    { num: 2, label: "Services & Scale" },
                    { num: 3, label: "Contact Details" },
                  ].map((item) => {
                    const isCurrent = step === item.num;
                    const isDone = step > item.num;
                    return (
                      <button
                        key={item.num}
                        type="button"
                        onClick={() => setStep(item.num as 1 | 2 | 3)}
                        className={`min-h-[44px] flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                          isCurrent
                            ? "border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent-soft)]"
                            : isDone
                            ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-300"
                            : "border-white/[0.07] bg-[#080A0E] text-zinc-400"
                        }`}
                      >
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-current text-[11px] shrink-0">
                          {isDone ? <Check className="h-3 w-3" /> : item.num}
                        </span>
                        <span className="hidden sm:inline">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="sm:hidden text-xs font-medium text-[var(--accent-soft)] text-center">
                  Step {step} of 3:{" "}
                  {step === 1
                    ? "Your Profile"
                    : step === 2
                    ? "Services & Scale"
                    : "Contact Details"}
                </p>
              </div>

              {step === 1 ? (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-100">
                      Which option best describes you?
                    </h3>
                    <p className="mt-1 text-sm text-zinc-400">
                      Select one so we tailor your consultation and fee guide.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {prospect.intakeConfig.clientTypes.map((type) => {
                      const active = clientType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setClientType(type)}
                          className={`min-h-[52px] flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors cursor-pointer ${
                            active
                              ? "border-[var(--accent)] bg-[var(--accent)]/15 text-zinc-50"
                              : "border-white/[0.08] bg-[#080A0E] text-zinc-300 hover:border-white/[0.16]"
                          }`}
                        >
                          <span>{type}</span>
                          {active ? (
                            <CheckCircle2 className="h-4 w-4 text-[var(--accent)] shrink-0" />
                          ) : null}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[#07080A] transition-opacity hover:opacity-90 cursor-pointer"
                    >
                      <span>Continue to Services</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ) : null}

              {step === 2 ? (
                <div className="space-y-7">
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-zinc-100">
                      Which services do you need support with?
                    </h3>
                    <p className="text-sm text-zinc-400">
                      Select all that apply.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {prospect.services.map((service) => {
                        const selected = selectedServices.includes(
                          service.intakePreset
                        );
                        return (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => toggleService(service.intakePreset)}
                            className={`min-h-[48px] flex items-center justify-between gap-2 rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                              selected
                                ? "border-[var(--accent)] bg-[var(--accent)]/15 text-zinc-50"
                                : "border-white/[0.08] bg-[#080A0E] text-zinc-300 hover:border-white/[0.16]"
                            }`}
                          >
                            <span>{service.title}</span>
                            <span
                              className={`h-5 w-5 rounded border flex items-center justify-center shrink-0 ${
                                selected
                                  ? "border-[var(--accent)] bg-[var(--accent)] text-[#07080A]"
                                  : "border-zinc-600"
                              }`}
                            >
                              {selected ? <Check className="h-3.5 w-3.5" /> : null}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-base font-semibold text-zinc-100">
                      {prospect.intakeConfig.scaleQuestionLabel}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {prospect.intakeConfig.scaleOptions.map((option) => {
                        const active = scaleBand === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setScaleBand(option)}
                            className={`min-h-[46px] rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                              active
                                ? "border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent-soft)]"
                                : "border-white/[0.08] bg-[#080A0E] text-zinc-300 hover:border-white/[0.16]"
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.12] px-5 py-3 text-sm font-medium text-zinc-300 hover:bg-white/[0.04] cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Back</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[#07080A] transition-opacity hover:opacity-90 cursor-pointer"
                    >
                      <span>Final Step: Contact Details</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ) : null}

              {step === 3 ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-100">
                      Where should {prospect.shortName} send your fee guide?
                    </h3>
                    <p className="mt-1 text-sm text-zinc-400">
                      No obligation. Your brief stays private and prepares your
                      free consultation.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="intake-name"
                        className="text-xs font-medium text-zinc-300 block"
                      >
                        Full Name *
                      </label>
                      <input
                        id="intake-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. David Patel"
                        className="w-full min-h-[46px] rounded-xl border border-white/[0.12] bg-[#080A0E] px-3.5 py-2.5 text-base sm:text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-[var(--accent)] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="intake-phone"
                        className="text-xs font-medium text-zinc-300 block"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="intake-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 07700 900123"
                        className="w-full min-h-[46px] rounded-xl border border-white/[0.12] bg-[#080A0E] px-3.5 py-2.5 text-base sm:text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-[var(--accent)] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="intake-email"
                        className="text-xs font-medium text-zinc-300 block"
                      >
                        Email Address
                      </label>
                      <input
                        id="intake-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.co.uk"
                        className="w-full min-h-[46px] rounded-xl border border-white/[0.12] bg-[#080A0E] px-3.5 py-2.5 text-base sm:text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-[var(--accent)] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="intake-window"
                        className="text-xs font-medium text-zinc-300 block"
                      >
                        Preferred Callback Window
                      </label>
                      <select
                        id="intake-window"
                        value={callbackWindow}
                        onChange={(e) => setCallbackWindow(e.target.value)}
                        className="w-full min-h-[46px] rounded-xl border border-white/[0.12] bg-[#080A0E] px-3.5 py-2.5 text-base sm:text-sm text-zinc-100 focus:border-[var(--accent)] focus:outline-none"
                      >
                        {CALLBACK_WINDOWS.map((win) => (
                          <option key={win} value={win}>
                            {win}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="intake-notes"
                      className="text-xs font-medium text-zinc-300 block"
                    >
                      Optional Note (Upcoming HMRC Deadline or Question)
                    </label>
                    <textarea
                      id="intake-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share any upcoming filing dates or specific questions..."
                      className="w-full rounded-xl border border-white/[0.12] bg-[#080A0E] px-3.5 py-2.5 text-base sm:text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>

                  {errorMsg ? (
                    <p className="text-sm text-amber-400">{errorMsg}</p>
                  ) : null}

                  <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.12] px-5 py-3 text-sm font-medium text-zinc-300 hover:bg-white/[0.04] cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Back</span>
                    </button>
                    <button
                      type="submit"
                      className="min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[#07080A] transition-opacity hover:opacity-90 cursor-pointer"
                    >
                      <span>Generate My Enquiry Brief</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              ) : null}
            </>
          ) : (
            <div className="space-y-6">
              <div className="flex items-start gap-3.5">
                <div className="h-11 w-11 rounded-2xl bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="h-6 w-6 text-emerald-400" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    Enquiry Brief Ready
                  </p>
                  <h3 className="text-2xl font-serif font-medium text-zinc-50 mt-1">
                    Thank you, {fullName.trim()}. Your Brief is Prepared.
                  </h3>
                  <p className="mt-1.5 text-sm text-zinc-400">
                    Send it directly to {prospect.firmName} on WhatsApp with one
                    tap, or call the office straight away.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--accent)]/30 bg-[var(--accent)]/10 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-soft)]">
                  Transparent Fee & Next-Step Guide ({scaleBand})
                </p>
                <p className="mt-1.5 text-sm sm:text-base text-zinc-100 leading-relaxed">
                  {feeHint}
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#080A0E] p-5 space-y-2 text-sm text-zinc-300">
                <p>
                  <span className="text-zinc-500">Client Profile:</span>{" "}
                  {clientType}
                </p>
                <p>
                  <span className="text-zinc-500">Selected Services:</span>{" "}
                  {selectedServices.join(", ") || "General Consultation"}
                </p>
                <p>
                  <span className="text-zinc-500">Preferred Callback:</span>{" "}
                  {callbackWindow}
                </p>
                {simulatorSummary ? (
                  <p>
                    <span className="text-zinc-500">Estimator Summary:</span>{" "}
                    {simulatorSummary}
                  </p>
                ) : null}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[50px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-[#06120A] transition-opacity hover:opacity-90"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send Pre-Filled Brief on WhatsApp</span>
                </a>
                <a
                  href={prospect.phoneHref}
                  className="min-h-[50px] inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.15] bg-white/[0.04] px-5 py-3 text-sm font-semibold text-zinc-100 hover:bg-white/[0.08]"
                >
                  <Phone className="h-4 w-4 text-[var(--accent)]" />
                  <span>Call {prospect.phoneDisplay}</span>
                </a>
              </div>

              <div className="flex justify-center pt-1">
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-zinc-200 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Edit Enquiry Details</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
