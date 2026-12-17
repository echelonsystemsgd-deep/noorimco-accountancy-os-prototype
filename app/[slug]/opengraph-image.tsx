import { OG_IMAGE_SIZE, renderProspectOgCard } from "@/lib/og-card";

export const alt = "Private Client Prototype Preview";
export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return renderProspectOgCard(slug);
}
