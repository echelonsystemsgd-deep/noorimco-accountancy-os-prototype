import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { getProspectBySlug } from "@/config/prospects";
import { ProspectShell } from "@/components/prototype/ProspectShell";

interface ProspectLayoutProps {
  children: ReactNode;
  params: Promise<{ slug: string }>;
}

export default async function ProspectLayout({
  children,
  params,
}: ProspectLayoutProps) {
  const { slug } = await params;
  const prospect = getProspectBySlug(slug);

  if (!prospect) {
    notFound();
  }

  return <ProspectShell prospect={prospect}>{children}</ProspectShell>;
}
