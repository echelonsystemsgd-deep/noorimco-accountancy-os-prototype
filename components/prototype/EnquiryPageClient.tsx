"use client";

import { useSearchParams } from "next/navigation";
import type { ProspectPrototypeConfig } from "@/types/prototype";
import { GuidedIntakeFlow } from "@/components/intake/GuidedIntakeFlow";

export function EnquiryPageClient({
  prospect,
}: {
  prospect: ProspectPrototypeConfig;
}) {
  const searchParams = useSearchParams();
  const service = searchParams.get("service");
  const scenario = searchParams.get("scenario");

  return (
    <GuidedIntakeFlow
      prospect={prospect}
      preselectedService={service}
      simulatorSummary={scenario}
    />
  );
}
