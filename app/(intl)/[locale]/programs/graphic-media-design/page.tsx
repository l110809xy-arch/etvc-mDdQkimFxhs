import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { ProgramPage } from "@/components/program-page";
import { isLocale, locales } from "@/lib/i18n";
import { loadOverrides } from "@/lib/overrides";
import { graphicMediaDesign as gmd } from "@/lib/programs";
import { buildProgramJsonLd, buildProgramMetadata } from "@/lib/seo";

/** 老挝语 / 英文 / 韩文的专业页（/lo/programs/…、/en/programs/…、/ko/programs/…） */
export function generateStaticParams() {
  return locales
    .filter((locale) => locale !== "zh")
    .map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale) || locale === "zh") return {};
  return buildProgramMetadata(locale, gmd.slug);
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale) || locale === "zh") notFound();

  const overrides = await loadOverrides();

  return (
    <PageShell
      locale={locale}
      overrides={overrides}
      jsonLd={buildProgramJsonLd(locale, {
        slug: gmd.slug,
        name: gmd.title[locale],
        description: gmd.lead[locale],
      })}
    >
      <ProgramPage locale={locale} />
    </PageShell>
  );
}
