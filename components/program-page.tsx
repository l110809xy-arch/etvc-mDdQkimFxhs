import type { ReactNode } from "react";
import { Icon } from "./icons";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { contact } from "@/lib/content";
import { localePath, type Locale, type Localized } from "@/lib/i18n";
import { graphicMediaDesign as gmd, programUi } from "@/lib/programs";

/**
 * 专业介绍页（平面设计与媒体设计）。
 *
 * 服务端组件：文案直接按 locale 取，不依赖 useLocale，
 * 这样 /lo /en /ko 三种语言首屏 HTML 就是正确文案，爬虫无需执行 JS。
 */
export function ProgramPage({ locale }: { locale: Locale }) {
  const home = localePath(locale);
  const pick = (value: Localized) => value[locale];

  return (
    <>
      <SiteHeader />

      <main id="top" className="bg-paper">
        {/* 首屏 */}
        <section className="border-b border-pine/10 bg-paper-2">
          <div className="shell py-12 md:py-16">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[11.5px] text-ink-soft/70">
              <a href={home} className="transition-colors hover:text-pine">
                {pick(programUi.breadcrumbHome)}
              </a>
              <span aria-hidden="true" className="text-ink-soft/35">
                /
              </span>
              <span className="text-ink/60">{pick(programUi.programmeLabel)}</span>
            </nav>

            <div className="mt-8 flex items-center gap-3">
              <span className="h-px w-8 bg-cinnabar" />
              <p className="text-[11px] font-medium tracking-[0.26em] text-cinnabar">
                {pick(programUi.programmeLabel)}
              </p>
            </div>

            <h1 className="mt-4 font-serif text-[clamp(1.9rem,4vw,3rem)] leading-[1.28] text-pine">
              {pick(gmd.title)}
            </h1>
            <p className="mt-3 text-[13px] tracking-[0.08em] text-ink-soft md:text-[14px]">
              {pick(gmd.level)}
            </p>

            <p className="mt-6 max-w-[64ch] text-[14px] leading-[1.95] text-ink/78 md:text-[15.5px]">
              {pick(gmd.lead)}
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden border border-pine/12 bg-pine/12 md:grid-cols-4">
              {gmd.stats.map((stat) => (
                <div
                  key={stat.value}
                  className="flex flex-col-reverse gap-2.5 bg-paper px-5 py-5"
                >
                  <dt className="text-[11.5px] tracking-[0.14em] text-ink-soft/75">
                    {pick(stat.label)}
                  </dt>
                  <dd className="flex items-baseline gap-1.5 font-serif text-[26px] leading-none text-pine md:text-[30px]">
                    {stat.value}
                    <span className="font-sans text-[11.5px] tracking-wide text-ink-soft/80">
                      {pick(stat.unit)}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 01 培养目标 */}
        <Section index="01" title={pick(gmd.goals.title)}>
          <div className="space-y-4">
            {gmd.goals.paragraphs.map((paragraph) => (
              <p
                key={pick(paragraph)}
                className="text-[14.5px] leading-[1.95] text-ink/82 md:text-[15.5px]"
              >
                {pick(paragraph)}
              </p>
            ))}
          </div>
        </Section>

        {/* 02 预期学习成果 */}
        <Section index="02" title={pick(gmd.outcomes.title)} tone="paper-2">
          <ul className="divide-y divide-pine/10 border-t border-pine/10">
            {gmd.outcomes.items.map((item) => (
              <li key={pick(item.label)} className="grid gap-2 py-6 md:grid-cols-[150px_1fr] md:gap-8">
                <p className="font-serif text-[15px] text-cinnabar">{pick(item.label)}</p>
                <p className="text-[14px] leading-[1.9] text-ink/80 md:text-[15px]">
                  {pick(item.text)}
                </p>
              </li>
            ))}
          </ul>
        </Section>

        {/* 03 课程结构 */}
        <Section index="03" title={pick(gmd.structure.title)} lead={pick(gmd.structure.lead)}>
          <figure>
            <div className="overflow-x-auto border border-pine/12">
              <table className="w-full min-w-[560px] border-collapse text-left">
                <thead>
                  <tr className="bg-pine-deep text-paper">
                    {gmd.structure.head.map((cell) => (
                      <th
                        key={pick(cell)}
                        scope="col"
                        className="px-4 py-3 text-[12px] font-medium tracking-wide whitespace-nowrap"
                      >
                        {pick(cell)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {gmd.structure.rows.map((row, rowIndex) => {
                    const isTotal = rowIndex === gmd.structure.rows.length - 1;
                    return (
                      <tr
                        key={pick(row[0])}
                        className={`border-t border-pine/10 ${
                          isTotal
                            ? "bg-pine/6 font-medium text-pine"
                            : "odd:bg-paper even:bg-paper-2/60"
                        }`}
                      >
                        {row.map((cell, i) => (
                          <td
                            key={`${pick(cell)}-${i}`}
                            className={`px-4 py-3 text-[13px] leading-relaxed tabular-nums ${
                              i === 0 ? "text-ink" : "text-ink/80"
                            }`}
                          >
                            {pick(cell)}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <figcaption className="mt-2.5 text-[11.5px] leading-relaxed text-ink-soft/70">
              {pick(gmd.structure.caption)}
            </figcaption>
          </figure>

          <div className="mt-10 border-l-2 border-gold/60 bg-paper-2 px-5 py-5">
            <p className="text-[11px] font-medium tracking-[0.22em] text-cinnabar">
              {pick(gmd.structure.org.title)}
            </p>
            <ul className="mt-4 space-y-2.5">
              {gmd.structure.org.items.map((item) => (
                <li
                  key={pick(item)}
                  className="relative pl-4 text-[13.5px] leading-[1.85] text-ink/78"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-[0.7em] left-0 h-[4px] w-[4px] bg-cinnabar"
                  />
                  {pick(item)}
                </li>
              ))}
            </ul>
          </div>
        </Section>

        {/* 04 八个专业模块 */}
        <Section
          index="04"
          title={pick(gmd.modules.title)}
          lead={pick(gmd.modules.lead)}
          tone="paper-2"
        >
          <ul className="grid grid-cols-1 gap-px overflow-hidden border border-pine/12 bg-pine/12 sm:grid-cols-2 lg:grid-cols-4">
            {gmd.modules.items.map((item, i) => (
              <li key={pick(item)} className="group bg-paper px-5 py-6">
                <span className="font-serif text-[11.5px] tracking-[0.16em] text-cinnabar">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-2.5 font-serif text-[15.5px] leading-snug text-pine">
                  {pick(item)}
                </p>
              </li>
            ))}
          </ul>
        </Section>

        {/* 05 入学条件 + 文凭 */}
        <Section index="05" title={pick(gmd.entry.title)}>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <ul className="lg:col-span-5">
              {gmd.entry.items.map((item) => (
                <li
                  key={pick(item)}
                  className="flex items-start gap-3 border-t border-pine/10 py-4 last:border-b"
                >
                  <Icon name="book" className="mt-0.5 h-4 w-4 shrink-0 text-gold/80" />
                  <span className="text-[14px] leading-[1.85] text-ink/80">{pick(item)}</span>
                </li>
              ))}
            </ul>

            <div className="lg:col-span-7">
              <h3 className="font-serif text-[17px] leading-snug text-pine">
                {pick(gmd.diploma.title)}
              </h3>
              <div className="mt-4 space-y-3.5">
                {gmd.diploma.paragraphs.map((paragraph) => (
                  <p
                    key={pick(paragraph)}
                    className="text-[13.5px] leading-[1.9] text-ink/78 md:text-[14.5px]"
                  >
                    {pick(paragraph)}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* 06 课程标准原文 */}
        <section className="border-y border-pine/10 bg-paper-2 py-14 md:py-20">
          <div className="shell">
            <div className="bg-pine-deep px-6 py-8 text-paper md:px-10 md:py-10">
              <p className="text-[10.5px] tracking-[0.24em] text-gold">
                {pick(gmd.download.title)}
              </p>
              <h2 className="mt-3 font-serif text-[19px] leading-snug md:text-[23px]">
                {pick(gmd.download.fileLabel)}
              </h2>
              <p className="mt-2.5 text-[12px] tracking-wide text-paper/55">
                {pick(gmd.download.fileMeta)}
              </p>
              <p className="mt-4 max-w-[58ch] text-[12.5px] leading-[1.85] text-paper/60">
                {pick(programUi.fileNote)}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={gmd.download.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-cinnabar px-5 py-2.5 text-[13px] font-medium tracking-wide text-white transition-colors hover:bg-[#a03f24]"
                >
                  <Icon name="download" className="h-4 w-4" />
                  {pick(programUi.download)}
                </a>
                <a
                  href={`tel:${contact.phones[0].tel}`}
                  className="inline-flex items-center gap-2 border border-paper/25 px-4 py-2.5 text-[13px] text-paper/85 transition-colors hover:border-paper/50 hover:text-paper"
                >
                  <Icon name="phone" className="h-3.5 w-3.5" />
                  {pick(programUi.consult)}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 报名 CTA */}
        <section className="bg-paper py-14 md:py-20">
          <div className="shell max-w-[760px]">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`${home}#apply`}
                className="inline-flex items-center gap-2 bg-cinnabar px-5 py-3 text-[13.5px] font-medium tracking-wide text-white transition-colors hover:bg-[#a03f24]"
              >
                {pick(programUi.apply)}
                <Icon name="arrowUpRight" className="h-4 w-4" />
              </a>
              <a
                href={home}
                className="inline-flex items-center gap-2 text-[13px] text-ink-soft transition-colors hover:text-pine"
              >
                <Icon name="arrow" className="h-4 w-4 rotate-180" />
                {pick(programUi.breadcrumbHome)}
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}

/** 带序号的版块标题，和首页各版块保持同一套视觉节奏 */
function Section({
  index,
  title,
  lead,
  tone = "paper",
  children,
}: {
  index: string;
  title: string;
  lead?: string;
  tone?: "paper" | "paper-2";
  children: ReactNode;
}) {
  return (
    <section
      className={`border-b border-pine/10 py-14 md:py-20 ${
        tone === "paper-2" ? "bg-paper-2" : "bg-paper"
      }`}
    >
      <div className="shell">
        <div className="flex items-baseline gap-4">
          <span className="font-serif text-[12px] tracking-[0.18em] text-cinnabar">{index}</span>
          <h2 className="font-serif text-[clamp(1.55rem,2.6vw,2.05rem)] leading-tight text-pine">
            {title}
          </h2>
        </div>
        {lead ? (
          <p className="mt-4 max-w-[62ch] text-[13.5px] leading-[1.9] text-ink/70 md:text-[14.5px]">
            {lead}
          </p>
        ) : null}
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}
