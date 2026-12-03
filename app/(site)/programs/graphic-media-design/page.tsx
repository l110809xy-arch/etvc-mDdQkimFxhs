import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { ProgramPage } from "@/components/program-page";
import { loadOverrides } from "@/lib/overrides";
import { graphicMediaDesign as gmd } from "@/lib/programs";
import { buildProgramJsonLd, buildProgramMetadata } from "@/lib/seo";

/** 中文专业页固定在 /programs/graphic-media-design（中文占根路径，不带 /zh 前缀） */
export const metadata: Metadata = buildProgramMetadata("zh", gmd.slug);

export default async function Page() {
  const overrides = await loadOverrides();

  return (
    <PageShell
      locale="zh"
      overrides={overrides}
      jsonLd={buildProgramJsonLd("zh", {
        slug: gmd.slug,
        name: gmd.title.zh,
        description: gmd.lead.zh,
      })}
    >
      <ProgramPage locale="zh" />
    </PageShell>
  );
}
