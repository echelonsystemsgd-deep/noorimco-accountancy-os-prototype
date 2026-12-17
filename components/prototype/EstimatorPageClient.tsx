"use client";

import { useRouter } from "next/navigation";
import type { ProspectPrototypeConfig } from "@/types/prototype";
import { VerticalSimulator } from "@/components/simulators/VerticalSimulator";

export function EstimatorPageClient({
  prospect,
}: {
  prospect: ProspectPrototypeConfig;
}) {
  const router = useRouter();

  const handleCarryToIntake = (summary: string, presetService?: string) => {
    const params = new URLSearchParams();
    params.set("scenario", summary);
    if (presetService) params.set("service", presetService);
    router.push(`/${prospect.slug}/enquiry?${params.toString()}`);
  };

  return (
    <VerticalSimulator
      prospect={prospect}
      onCarryToIntake={handleCarryToIntake}
    />
  );
}
