"use client";

import Link from "next/link";
import * as Accordion from "@radix-ui/react-accordion";
import { ArrowRight, ChevronDown, MessageCircle, Phone } from "lucide-react";
import type { ProspectPrototypeConfig } from "@/types/prototype";
import { buildWhatsAppHref } from "@/lib/utils";

export function FaqsDetailView({
  prospect,
}: {
  prospect: ProspectPrototypeConfig;
}) {
  const base = `/${prospect.slug}`;
  const quickWhatsAppHref = buildWhatsAppHref(
    prospect.whatsappDigits,
    `Hello ${prospect.firmName}, I have a question after reading your FAQs.`
  );

  return (
    <section className="py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-2.5">
            Frequently Asked Questions
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-zinc-50 leading-[1.08] text-balance">
            Straight Answers Before You Switch or Instruct Us.
          </h1>
          <p className="mt-4 text-base text-zinc-300 leading-relaxed">
            Clear guidance on switching smoothly, fixed-fee retainers, HMRC
            compliance, and structuring for UK directors and landlords.
          </p>
        </div>

        <Accordion.Root
          type="single"
          collapsible
          defaultValue="faq-0"
          className="space-y-3"
        >
          {prospect.faqs.map((faq, idx) => (
            <Accordion.Item
              key={faq.question}
              value={`faq-${idx}`}
              className="rounded-2xl border border-white/[0.08] bg-[#0D1015] overflow-hidden"
            >
              <Accordion.Header>
                <Accordion.Trigger className="group w-full min-h-[56px] flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left text-sm sm:text-base font-medium text-zinc-100 hover:text-[var(--accent-soft)] transition-colors cursor-pointer">
                  <span>{faq.question}</span>
                  <ChevronDown className="h-4 w-4 text-zinc-400 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180 group-data-[state=open]:text-[var(--accent)]" />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="px-5 sm:px-6 pb-5 text-sm text-zinc-300 leading-relaxed">
                {faq.answer}
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>

        <div className="rounded-3xl border border-white/[0.09] bg-[#0D1015] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h2 className="font-serif text-2xl font-medium text-zinc-50">
              Still Have a Specific Question?
            </h2>
            <p className="mt-1.5 text-sm text-zinc-300">
              Speak directly with {prospect.firmName} ({prospect.hours}).
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              href={`${base}/enquiry`}
              className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[#07080A] hover:opacity-90"
            >
              <span>60-Second Enquiry</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={prospect.phoneHref}
              className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.14] bg-[#080A0E] px-4 py-2.5 text-sm font-semibold text-zinc-100"
            >
              <Phone className="h-4 w-4 text-[var(--accent)]" />
              <span>Call</span>
            </a>
            <a
              href={quickWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-[#06120A]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
