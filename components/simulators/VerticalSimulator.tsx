"use client";

import { useMemo, useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { motion } from "framer-motion";
import { ArrowRight, Calculator, Info } from "lucide-react";
import type { ProspectPrototypeConfig } from "@/types/prototype";
import { RangeSlider } from "@/components/ui/RangeSlider";
import { NumberTicker } from "@/components/ui/NumberTicker";
import { formatGBP } from "@/lib/utils";

interface VerticalSimulatorProps {
  prospect: ProspectPrototypeConfig;
  onCarryToIntake: (summary: string, presetService?: string) => void;
}

function calculateUkCorporationTax(profit: number): number {
  if (profit <= 0) return 0;
  if (profit <= 50_000) return profit * 0.19;
  if (profit <= 250_000) return 50_000 * 0.19 + (profit - 50_000) * 0.265;
  return profit * 0.25;
}

function calculateMonthlyMortgage(
  principal: number,
  annualRatePct: number,
  years: number
): number {
  const monthlyRate = annualRatePct / 100 / 12;
  const totalPayments = years * 12;
  if (monthlyRate === 0) return principal / totalPayments;
  const factor = Math.pow(1 + monthlyRate, totalPayments);
  return (principal * (monthlyRate * factor)) / (factor - 1);
}

function estimateUkResidentialSdlt(propertyPrice: number): number {
  let tax = 0;
  if (propertyPrice > 1_500_000) {
    tax += (propertyPrice - 1_500_000) * 0.12;
    propertyPrice = 1_500_000;
  }
  if (propertyPrice > 925_000) {
    tax += (propertyPrice - 925_000) * 0.1;
    propertyPrice = 925_000;
  }
  if (propertyPrice > 250_000) {
    tax += (propertyPrice - 250_000) * 0.05;
  }
  return tax;
}

export function VerticalSimulator({
  prospect,
  onCarryToIntake,
}: VerticalSimulatorProps) {
  // Accountancy states
  const [accountancyTab, setAccountancyTab] = useState<"spv" | "ct600">("spv");
  const [rentalProfit, setRentalProfit] = useState(65000);
  const [mortgageInterest, setMortgageInterest] = useState(28000);
  const [companyProfit, setCompanyProfit] = useState(95000);

  // Mortgage states
  const [loanAmount, setLoanAmount] = useState(450000);
  const [termYears, setTermYears] = useState(25);
  const [currentRate, setCurrentRate] = useState(5.6);
  const [targetRate, setTargetRate] = useState(4.35);

  // Wealth IFA states
  const [annualPensionContrib, setAnnualPensionContrib] = useState(25000);
  const [taxBand, setTaxBand] = useState<20 | 40 | 45>(40);
  const [horizonYears, setHorizonYears] = useState(15);

  // Property Estate states
  const [propertyValue, setPropertyValue] = useState(425000);
  const [monthlyRent, setMonthlyRent] = useState(2350);
  const [annualCosts, setAnnualCosts] = useState(4200);

  // Probate Legal states
  const [estateValue, setEstateValue] = useState(850000);
  const [marriedCoupleAllowance, setMarriedCoupleAllowance] = useState(true);

  const spvMetrics = useMemo(() => {
    const cappedInterest = Math.min(mortgageInterest, rentalProfit);
    const personalTax = Math.max(
      0,
      rentalProfit * 0.4 - cappedInterest * 0.2
    );
    const spvNetProfit = Math.max(0, rentalProfit - mortgageInterest);
    const spvCorpTax = calculateUkCorporationTax(spvNetProfit);
    const annualTaxSaved = Math.max(0, personalTax - spvCorpTax);
    const spvEffectiveRate =
      spvNetProfit > 0 ? (spvCorpTax / spvNetProfit) * 100 : 0;

    return {
      personalTax,
      spvNetProfit,
      spvCorpTax,
      annualTaxSaved,
      spvEffectiveRate,
    };
  }, [rentalProfit, mortgageInterest]);

  const ct600Metrics = useMemo(() => {
    const optimalSalary = 12570;
    const taxableProfit = Math.max(0, companyProfit - optimalSalary);
    const ctLiability = calculateUkCorporationTax(taxableProfit);
    const effectiveRate =
      taxableProfit > 0 ? (ctLiability / taxableProfit) * 100 : 0;
    const distributableDividends = Math.max(0, taxableProfit - ctLiability);
    const basicRateDividendRoom = Math.max(
      0,
      Math.min(distributableDividends, 37700)
    );

    return {
      optimalSalary,
      taxableProfit,
      ctLiability,
      effectiveRate,
      distributableDividends,
      basicRateDividendRoom,
    };
  }, [companyProfit]);

  const mortgageMetrics = useMemo(() => {
    const currentMonthly = calculateMonthlyMortgage(
      loanAmount,
      currentRate,
      termYears
    );
    const targetMonthly = calculateMonthlyMortgage(
      loanAmount,
      targetRate,
      termYears
    );
    const monthlySaving = Math.max(0, currentMonthly - targetMonthly);
    const fiveYearSaving = monthlySaving * 60;
    const indicativePropertyPrice = Math.round(loanAmount / 0.75);
    const sdltEstimate = estimateUkResidentialSdlt(indicativePropertyPrice);
    return {
      currentMonthly,
      targetMonthly,
      monthlySaving,
      fiveYearSaving,
      indicativePropertyPrice,
      sdltEstimate,
    };
  }, [loanAmount, currentRate, targetRate, termYears]);

  const wealthMetrics = useMemo(() => {
    const immediateRelief = annualPensionContrib * (taxBand / 100);
    const netOutOfPocket = annualPensionContrib - immediateRelief;
    const r = 0.06;
    const projectedPot =
      annualPensionContrib * ((Math.pow(1 + r, horizonYears) - 1) / r);
    const totalPersonalCost = netOutOfPocket * horizonYears;
    return {
      immediateRelief,
      netOutOfPocket,
      projectedPot,
      totalPersonalCost,
    };
  }, [annualPensionContrib, taxBand, horizonYears]);

  const propertyMetrics = useMemo(() => {
    const annualRent = monthlyRent * 12;
    const grossYield = (annualRent / propertyValue) * 100;
    const netCashflow = Math.max(0, annualRent - annualCosts);
    const netYield = (netCashflow / propertyValue) * 100;
    return { annualRent, grossYield, netCashflow, netYield };
  }, [propertyValue, monthlyRent, annualCosts]);

  const probateMetrics = useMemo(() => {
    const allowance = marriedCoupleAllowance ? 1_000_000 : 500_000;
    const taxableEstate = Math.max(0, estateValue - allowance);
    const ihtEstimate = taxableEstate * 0.4;
    return { allowance, taxableEstate, ihtEstimate };
  }, [estateValue, marriedCoupleAllowance]);

  const handleCarry = () => {
    if (prospect.vertical === "accountancy") {
      if (accountancyTab === "spv") {
        onCarryToIntake(
          `Section 24 SPV Review: ${formatGBP(rentalProfit)} annual rental profit, ${formatGBP(mortgageInterest)} mortgage interest (est. ${formatGBP(spvMetrics.annualTaxSaved)}/yr tax retained in SPV).`,
          "Property & Capital Gains Tax (CGT)"
        );
      } else {
        onCarryToIntake(
          `CT600 & Director Planning: ${formatGBP(companyProfit)} annual company profit (est. CT600 ${formatGBP(ct600Metrics.ctLiability)}, distributable ${formatGBP(ct600Metrics.distributableDividends)}).`,
          "Corporation Tax (CT600) & Limited Companies"
        );
      }
      return;
    }

    if (prospect.vertical === "mortgage_finance") {
      onCarryToIntake(
        `Mortgage / Refinance Scenario: ${formatGBP(loanAmount)} over ${termYears} yrs, comparing ${currentRate.toFixed(2)}% vs ${targetRate.toFixed(2)}% (est. saving ${formatGBP(mortgageMetrics.monthlySaving)}/mo).`,
        "Residential Purchase & Remortgage"
      );
      return;
    }

    if (prospect.vertical === "wealth_ifa") {
      onCarryToIntake(
        `Pension Tax Relief Scenario: ${formatGBP(annualPensionContrib)}/yr contribution at ${taxBand}% tax band over ${horizonYears} yrs (est. ${formatGBP(wealthMetrics.immediateRelief)}/yr relief).`,
        "SIPP, Company Contributions & Retirement Modelling"
      );
      return;
    }

    if (prospect.vertical === "property_estate") {
      onCarryToIntake(
        `Landlord Yield Scenario: ${formatGBP(propertyValue)} property at ${formatGBP(monthlyRent)}/mo rent (${propertyMetrics.grossYield.toFixed(1)}% gross yield).`
      );
      return;
    }

    onCarryToIntake(
      `UK Estate & Probate Scenario: ${formatGBP(estateValue)} estate value (est. IHT exposure ${formatGBP(probateMetrics.ihtEstimate)}).`
    );
  };

  return (
    <section
      id="simulator"
      className="scroll-mt-20 py-12 sm:py-16 lg:py-20 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8 sm:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-3">
            Interactive UK Financial Modeller
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-zinc-50 leading-[1.1] text-balance">
            {prospect.vertical === "accountancy" &&
              "Model Your UK Tax Position Before Your Consultation."}
            {prospect.vertical === "mortgage_finance" &&
              "Compare UK Repayment & Refinance Savings Instantly."}
            {prospect.vertical === "wealth_ifa" &&
              "Project Your UK Pension Tax Relief & Compounding."}
            {prospect.vertical === "property_estate" &&
              "Calculate Net UK Landlord Yield & Cashflow."}
            {prospect.vertical === "probate_legal_insurance" &&
              "Estimate UK Estate Thresholds & Probate Scope."}
          </h2>
          <p className="mt-4 text-base text-zinc-300 leading-relaxed">
            Adjust the figures below to test real UK thresholds, then carry your
            scenario directly into our 60-second enquiry brief for tailored advice.
          </p>
        </div>

        <div className="rounded-3xl border border-white/[0.09] bg-[#0D1015] p-5 sm:p-8 lg:p-10 shadow-2xl">
          {prospect.vertical === "accountancy" ? (
            <Tabs.Root
              value={accountancyTab}
              onValueChange={(val) =>
                setAccountancyTab(val as "spv" | "ct600")
              }
            >
              <Tabs.List
                aria-label="Accountancy tax calculators"
                className="inline-flex flex-wrap gap-2 rounded-xl bg-[#07090C] p-1.5 border border-white/[0.06] mb-8 w-full sm:w-auto"
              >
                {[
                  {
                    id: "spv",
                    label: "Section 24 Property SPV Relief",
                  },
                  {
                    id: "ct600",
                    label: "CT600 & Director Take-Home",
                  },
                ].map((tab) => {
                  const active = accountancyTab === tab.id;
                  return (
                    <Tabs.Trigger
                      key={tab.id}
                      value={tab.id}
                      className="relative flex-1 sm:flex-initial min-h-[44px] rounded-lg px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    >
                      {active ? (
                        <motion.span
                          layoutId="sim-tab-indicator"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-lg bg-[var(--accent)]/15 border border-[var(--accent)]/40"
                        />
                      ) : null}
                      <span
                        className={`relative z-10 ${
                          active ? "text-[var(--accent-soft)]" : "text-zinc-400"
                        }`}
                      >
                        {tab.label}
                      </span>
                    </Tabs.Trigger>
                  );
                })}
              </Tabs.List>

              <Tabs.Content value="spv" className="outline-none">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                  <div className="lg:col-span-6 space-y-7">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-zinc-400 mb-1">
                        ITTOIA 2005 vs CTA 2010
                      </p>
                      <h3 className="text-lg font-semibold text-zinc-100 text-balance">
                        Personal Higher-Rate Landlord vs Limited Company SPV
                      </h3>
                    </div>

                    <RangeSlider
                      id="sim-rental-profit"
                      label="Annual Rental Profit (Before Mortgage Interest)"
                      value={rentalProfit}
                      min={15000}
                      max={150000}
                      step={2500}
                      displayValue={formatGBP(rentalProfit)}
                      helperText="Gross rental income less allowable property running costs before finance charges."
                      onChange={(val) => {
                        setRentalProfit(val);
                        if (mortgageInterest > val) {
                          setMortgageInterest(Math.max(5000, Math.min(val, 60000)));
                        }
                      }}
                    />

                    <RangeSlider
                      id="sim-mortgage-interest"
                      label="Annual Buy-to-Let Mortgage Interest"
                      value={mortgageInterest}
                      min={5000}
                      max={60000}
                      step={1000}
                      displayValue={formatGBP(mortgageInterest)}
                      helperText="Under Section 24, individual landlords only receive a 20% basic-rate tax credit on finance costs."
                      onChange={setMortgageInterest}
                    />
                  </div>

                  <div className="lg:col-span-6 rounded-2xl border border-white/[0.08] bg-[#080A0E] p-6 sm:p-7 space-y-6">
                    <div className="flex items-start justify-between gap-4 border-b border-white/[0.07] pb-5">
                      <div>
                        <p className="text-xs uppercase tracking-wider text-zinc-400">
                          Estimated Annual Tax Retained in SPV
                        </p>
                        <div className="mt-2 text-4xl sm:text-5xl font-serif font-medium text-[var(--accent)]">
                          <NumberTicker
                            value={spvMetrics.annualTaxSaved}
                            prefix="£"
                          />
                        </div>
                      </div>
                      <span className="inline-flex items-center rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-3 py-1 text-xs font-medium text-[var(--accent-soft)]">
                        Section 24 Impact
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="rounded-xl bg-[#10131A] p-4 border border-white/[0.06]">
                        <p className="text-xs text-zinc-400">
                          Personal Tax (40% Band)
                        </p>
                        <p className="mt-1.5 text-2xl font-semibold text-zinc-100">
                          <NumberTicker
                            value={spvMetrics.personalTax}
                            prefix="£"
                          />
                        </p>
                        <p className="mt-1 text-xs text-zinc-500">
                          After 20% Section 24 credit
                        </p>
                      </div>

                      <div className="rounded-xl bg-[#10131A] p-4 border border-white/[0.06]">
                        <p className="text-xs text-zinc-400">
                          SPV Corporation Tax
                        </p>
                        <p className="mt-1.5 text-2xl font-semibold text-emerald-400">
                          <NumberTicker
                            value={spvMetrics.spvCorpTax}
                            prefix="£"
                          />
                        </p>
                        <p className="mt-1 text-xs text-zinc-500 tabular-nums">
                          {spvMetrics.spvEffectiveRate.toFixed(1)}% effective CT
                          rate on {formatGBP(spvMetrics.spvNetProfit)} net
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCarry}
                      className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[#07080A] transition-opacity hover:opacity-90 cursor-pointer"
                    >
                      <Calculator className="h-4 w-4" />
                      <span>Review This SPV Scenario With {prospect.shortName}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </Tabs.Content>

              <Tabs.Content value="ct600" className="outline-none">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                  <div className="lg:col-span-6 space-y-7">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-zinc-400 mb-1">
                        UK Corporation Tax Bands (19% / Marginal / 25%)
                      </p>
                      <h3 className="text-lg font-semibold text-zinc-100">
                        Limited Company CT600 & Director Remuneration Guide
                      </h3>
                    </div>

                    <RangeSlider
                      id="sim-company-profit"
                      label="Annual Company Profit (Before Director Salary)"
                      value={companyProfit}
                      min={30000}
                      max={250000}
                      step={5000}
                      displayValue={formatGBP(companyProfit)}
                      helperText="Includes standard £12,570 tax-efficient director salary deduction before calculating CT600."
                      onChange={setCompanyProfit}
                    />

                    <div className="rounded-xl border border-white/[0.07] bg-[#080A0E] p-4 text-sm text-zinc-300 space-y-1.5">
                      <p className="font-medium text-zinc-100">
                        Optimal Remuneration Structure
                      </p>
                      <p className="text-xs text-zinc-400 leading-relaxed">
                        Pairing a {formatGBP(ct600Metrics.optimalSalary)} PAYE
                        salary with up to{" "}
                        {formatGBP(ct600Metrics.basicRateDividendRoom)} in
                        basic-rate dividends keeps personal tax efficient while
                        retaining surplus profits for pension funding or growth.
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-6 rounded-2xl border border-white/[0.08] bg-[#080A0E] p-6 sm:p-7 space-y-6">
                    <div className="flex items-start justify-between gap-4 border-b border-white/[0.07] pb-5">
                      <div>
                        <p className="text-xs uppercase tracking-wider text-zinc-400">
                          Estimated Annual CT600 Liability
                        </p>
                        <div className="mt-2 text-4xl sm:text-5xl font-serif font-medium text-[var(--accent)]">
                          <NumberTicker
                            value={ct600Metrics.ctLiability}
                            prefix="£"
                          />
                        </div>
                      </div>
                      <span className="inline-flex items-center rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-3 py-1 text-xs font-medium text-[var(--accent-soft)] tabular-nums">
                        {ct600Metrics.effectiveRate.toFixed(1)}% Effective Rate
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="rounded-xl bg-[#10131A] p-4 border border-white/[0.06]">
                        <p className="text-xs text-zinc-400">
                          Taxable Profit (Post Salary)
                        </p>
                        <p className="mt-1.5 text-2xl font-semibold text-zinc-100">
                          <NumberTicker
                            value={ct600Metrics.taxableProfit}
                            prefix="£"
                          />
                        </p>
                        <p className="mt-1 text-xs text-zinc-500">
                          After £12,570 director salary
                        </p>
                      </div>

                      <div className="rounded-xl bg-[#10131A] p-4 border border-white/[0.06]">
                        <p className="text-xs text-zinc-400">
                          Distributable Post-Tax Profit
                        </p>
                        <p className="mt-1.5 text-2xl font-semibold text-emerald-400">
                          <NumberTicker
                            value={ct600Metrics.distributableDividends}
                            prefix="£"
                          />
                        </p>
                        <p className="mt-1 text-xs text-zinc-500">
                          Available for dividends or reserves
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCarry}
                      className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[#07080A] transition-opacity hover:opacity-90 cursor-pointer"
                    >
                      <Calculator className="h-4 w-4" />
                      <span>Optimise This CT600 Position With {prospect.shortName}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </Tabs.Content>
            </Tabs.Root>
          ) : null}

          {prospect.vertical === "mortgage_finance" ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-6 space-y-6">
                <RangeSlider
                  id="sim-loan-amount"
                  label="Mortgage Borrowing Amount"
                  value={loanAmount}
                  min={100000}
                  max={1500000}
                  step={25000}
                  displayValue={formatGBP(loanAmount)}
                  onChange={setLoanAmount}
                />
                <RangeSlider
                  id="sim-term-years"
                  label="Repayment Term"
                  value={termYears}
                  min={10}
                  max={35}
                  step={1}
                  displayValue={`${termYears} years`}
                  onChange={setTermYears}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <RangeSlider
                    id="sim-current-rate"
                    label="Current / SVR Rate"
                    value={currentRate}
                    min={3.0}
                    max={8.5}
                    step={0.05}
                    displayValue={`${currentRate.toFixed(2)}%`}
                    onChange={setCurrentRate}
                  />
                  <RangeSlider
                    id="sim-target-rate"
                    label="Target Refinance Rate"
                    value={targetRate}
                    min={3.0}
                    max={7.5}
                    step={0.05}
                    displayValue={`${targetRate.toFixed(2)}%`}
                    onChange={setTargetRate}
                  />
                </div>
              </div>

              <div className="lg:col-span-6 rounded-2xl border border-white/[0.08] bg-[#080A0E] p-6 sm:p-7 space-y-6">
                <div className="border-b border-white/[0.07] pb-5">
                  <p className="text-xs uppercase tracking-wider text-zinc-400">
                    Estimated Monthly Refinance Saving
                  </p>
                  <div className="mt-2 text-4xl sm:text-5xl font-serif font-medium text-[var(--accent)]">
                    <NumberTicker
                      value={mortgageMetrics.monthlySaving}
                      prefix="£"
                      suffix="/mo"
                    />
                  </div>
                  <p className="mt-1.5 text-xs text-zinc-400 tabular-nums">
                    Approx. {formatGBP(mortgageMetrics.fiveYearSaving)} saved over
                    a 5-year fixed period
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl bg-[#10131A] p-4 border border-white/[0.06]">
                    <p className="text-xs text-zinc-400">Target Monthly Payment</p>
                    <p className="mt-1.5 text-2xl font-semibold text-emerald-400">
                      <NumberTicker
                        value={mortgageMetrics.targetMonthly}
                        prefix="£"
                      />
                    </p>
                    <p className="mt-1 text-xs text-zinc-500 tabular-nums">
                      vs {formatGBP(mortgageMetrics.currentMonthly)}/mo currently
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#10131A] p-4 border border-white/[0.06]">
                    <p className="text-xs text-zinc-400">
                      Indicative SDLT (75% LTV Purchase)
                    </p>
                    <p className="mt-1.5 text-2xl font-semibold text-zinc-100">
                      <NumberTicker
                        value={mortgageMetrics.sdltEstimate}
                        prefix="£"
                      />
                    </p>
                    <p className="mt-1 text-xs text-zinc-500 tabular-nums">
                      On est. {formatGBP(mortgageMetrics.indicativePropertyPrice)}{" "}
                      value
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCarry}
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[#07080A] transition-opacity hover:opacity-90 cursor-pointer"
                >
                  <Calculator className="h-4 w-4" />
                  <span>Carry Scenario Into 60-Second DIP Enquiry</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : null}

          {prospect.vertical === "wealth_ifa" ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-6 space-y-6">
                <RangeSlider
                  id="sim-pension-contrib"
                  label="Annual Gross Pension Contribution"
                  value={annualPensionContrib}
                  min={5000}
                  max={60000}
                  step={2500}
                  displayValue={formatGBP(annualPensionContrib)}
                  helperText="Standard UK annual pension allowance is up to £60,000 per tax year."
                  onChange={setAnnualPensionContrib}
                />

                <div className="space-y-2.5">
                  <span className="text-sm font-medium text-zinc-200 block">
                    Your Marginal UK Income Tax Band
                  </span>
                  <div className="grid grid-cols-3 gap-2.5">
                    {([20, 40, 45] as const).map((band) => (
                      <button
                        key={band}
                        type="button"
                        onClick={() => setTaxBand(band)}
                        className={`min-h-[44px] rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                          taxBand === band
                            ? "border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent-soft)]"
                            : "border-white/[0.08] bg-[#080A0E] text-zinc-400 hover:text-zinc-200"
                        }`}
                      >
                        {band}% Band
                      </button>
                    ))}
                  </div>
                </div>

                <RangeSlider
                  id="sim-horizon-years"
                  label="Investment Time Horizon"
                  value={horizonYears}
                  min={5}
                  max={25}
                  step={1}
                  displayValue={`${horizonYears} years`}
                  helperText="Illustrated at a 6% annual net compounded growth rate."
                  onChange={setHorizonYears}
                />
              </div>

              <div className="lg:col-span-6 rounded-2xl border border-white/[0.08] bg-[#080A0E] p-6 sm:p-7 space-y-6">
                <div className="border-b border-white/[0.07] pb-5">
                  <p className="text-xs uppercase tracking-wider text-zinc-400">
                    Projected Compounded Pension Pot ({horizonYears} Yrs)
                  </p>
                  <div className="mt-2 text-4xl sm:text-5xl font-serif font-medium text-[var(--accent)]">
                    <NumberTicker value={wealthMetrics.projectedPot} prefix="£" />
                  </div>
                  <p className="mt-1.5 text-xs text-zinc-400 tabular-nums">
                    Total net personal cost: {formatGBP(wealthMetrics.totalPersonalCost)}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl bg-[#10131A] p-4 border border-white/[0.06]">
                    <p className="text-xs text-zinc-400">
                      Annual HMRC Tax Relief ({taxBand}%)
                    </p>
                    <p className="mt-1.5 text-2xl font-semibold text-emerald-400">
                      <NumberTicker
                        value={wealthMetrics.immediateRelief}
                        prefix="£"
                      />
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#10131A] p-4 border border-white/[0.06]">
                    <p className="text-xs text-zinc-400">
                      Effective Net Annual Cost
                    </p>
                    <p className="mt-1.5 text-2xl font-semibold text-zinc-100">
                      <NumberTicker
                        value={wealthMetrics.netOutOfPocket}
                        prefix="£"
                      />
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCarry}
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[#07080A] transition-opacity hover:opacity-90 cursor-pointer"
                >
                  <Calculator className="h-4 w-4" />
                  <span>Discuss This Wealth Plan With {prospect.shortName}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : null}

          {prospect.vertical === "property_estate" ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 space-y-6">
                <RangeSlider
                  id="sim-prop-value"
                  label="Estimated Property Value"
                  value={propertyValue}
                  min={150000}
                  max={1500000}
                  step={25000}
                  displayValue={formatGBP(propertyValue)}
                  onChange={setPropertyValue}
                />
                <RangeSlider
                  id="sim-monthly-rent"
                  label="Expected Monthly Rent"
                  value={monthlyRent}
                  min={750}
                  max={6500}
                  step={50}
                  displayValue={formatGBP(monthlyRent)}
                  onChange={setMonthlyRent}
                />
                <RangeSlider
                  id="sim-annual-costs"
                  label="Annual Management, Insurance & Maintenance"
                  value={annualCosts}
                  min={1000}
                  max={18000}
                  step={250}
                  displayValue={formatGBP(annualCosts)}
                  onChange={setAnnualCosts}
                />
              </div>
              <div className="lg:col-span-6 rounded-2xl border border-white/[0.08] bg-[#080A0E] p-6 sm:p-7 space-y-6">
                <div className="border-b border-white/[0.07] pb-5">
                  <p className="text-xs uppercase tracking-wider text-zinc-400">
                    Net Annual Landlord Cashflow
                  </p>
                  <div className="mt-2 text-4xl sm:text-5xl font-serif font-medium text-[var(--accent)]">
                    <NumberTicker value={propertyMetrics.netCashflow} prefix="£" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-[#10131A] p-4 border border-white/[0.06]">
                    <p className="text-xs text-zinc-400">Gross Yield</p>
                    <p className="mt-1.5 text-2xl font-semibold text-zinc-100 tabular-nums">
                      {propertyMetrics.grossYield.toFixed(1)}%
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#10131A] p-4 border border-white/[0.06]">
                    <p className="text-xs text-zinc-400">Net Yield</p>
                    <p className="mt-1.5 text-2xl font-semibold text-emerald-400 tabular-nums">
                      {propertyMetrics.netYield.toFixed(1)}%
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCarry}
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[#07080A] cursor-pointer"
                >
                  <span>Request Valuation & Yield Review</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : null}

          {prospect.vertical === "probate_legal_insurance" ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 space-y-6">
                <RangeSlider
                  id="sim-estate-value"
                  label="Estimated Gross UK Estate Value"
                  value={estateValue}
                  min={250000}
                  max={3000000}
                  step={25000}
                  displayValue={formatGBP(estateValue)}
                  onChange={setEstateValue}
                />
                <button
                  type="button"
                  onClick={() =>
                    setMarriedCoupleAllowance((prev) => !prev)
                  }
                  className={`min-h-[44px] w-full rounded-xl border px-4 py-3 text-left text-sm transition-colors cursor-pointer ${
                    marriedCoupleAllowance
                      ? "border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent-soft)]"
                      : "border-white/[0.08] bg-[#080A0E] text-zinc-400"
                  }`}
                >
                  Transferable Married / Civil Partner Nil-Rate Band (£1,000,000
                  combined with RNRB):{" "}
                  <strong>{marriedCoupleAllowance ? "Included" : "Single (£500,000)"}</strong>
                </button>
              </div>
              <div className="lg:col-span-6 rounded-2xl border border-white/[0.08] bg-[#080A0E] p-6 sm:p-7 space-y-6">
                <div className="border-b border-white/[0.07] pb-5">
                  <p className="text-xs uppercase tracking-wider text-zinc-400">
                    Indicative IHT Exposure (40% Above Band)
                  </p>
                  <div className="mt-2 text-4xl sm:text-5xl font-serif font-medium text-[var(--accent)]">
                    <NumberTicker value={probateMetrics.ihtEstimate} prefix="£" />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCarry}
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[#07080A] cursor-pointer"
                >
                  <span>Request Fixed-Fee Probate Assessment</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : null}

          <div className="mt-7 flex items-start gap-2.5 border-t border-white/[0.06] pt-5 text-xs text-zinc-400 leading-relaxed">
            <Info className="h-4 w-4 text-zinc-500 shrink-0 mt-0.5" />
            <p>
              Illustrative UK estimate only. Tax bands, allowances, and lender
              criteria depend on individual circumstances. Request a free
              consultation with {prospect.firmName} for tailored advice.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
