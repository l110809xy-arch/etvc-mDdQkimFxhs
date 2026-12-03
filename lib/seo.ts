/**
 * SEO / GEO 中枢配置
 *
 * 所有和搜索引擎、生成式引擎（ChatGPT / Perplexity / Google AI Overviews）
 * 相关的元信息都集中在这里，避免散落在各个 layout 里各写一套。
 *
 * 站点根地址通过 NEXT_PUBLIC_SITE_URL 注入；未配置时回退到 Vercel 生产域名。
 * 将来绑定自定义域名，只需在 Vercel 环境变量里加一条，无需改代码。
 */

import type { Metadata } from "next";
import type { Article } from "./articles";
import { academics, admissions, announcement, contact, faq, school, welfare } from "./content";
import { localeMeta, locales, localePath, type Locale } from "./i18n";

export { localePath };

/**
 * 正式站点地址。
 *
 * 官网域名 www.etvc.org 已绑定上线，但环境变量 NEXT_PUBLIC_SITE_URL 里
 * 可能还留着早期的 *.vercel.app 临时地址。若不处理，canonical、hreflang、
 * sitemap、og:url 会全部指向临时域名，搜索引擎会把两套地址当成重复内容，
 * 分享卡片也会显示 vercel.app。
 *
 * 因此：环境变量缺失、或仍是 *.vercel.app 时，一律回退到正式域名；
 * 将来换成别的自定义域名，只要把环境变量改成新域名即可，这里的回退不会生效。
 */
const OFFICIAL_SITE_URL = "https://www.etvc.org";

const envSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const SITE_URL = (
  !envSiteUrl || /\.vercel\.app$/i.test(envSiteUrl) ? OFFICIAL_SITE_URL : envSiteUrl
).replace(/\/+$/, "");

/** 站点主机名（去掉协议），页脚与 AI 知识库展示用 */
export const SITE_HOST = SITE_URL.replace(/^https?:\/\//, "");

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** hreflang 映射：x-default 指向中文首页 */
export function languageAlternates(): Record<string, string> {
  const map: Record<string, string> = {};
  for (const code of locales) {
    map[localeMeta[code].htmlLang] = absoluteUrl(localePath(code));
  }
  map["x-default"] = absoluteUrl(localePath("zh"));
  return map;
}

/**
 * 每种语言独立的标题与描述（不要用一套中文塞给所有语言）。
 * description 控制在 150 字符（中日韩约 80 字）以内，
 * 超出会被搜索结果截断，反而看不全重点。
 */
const seoCopy: Record<Locale, { title: string; description: string; ogAlt: string }> = {
  zh: {
    title: "民族职业技术学院 ETVC｜学好双语 发展职业 走向国际",
    description:
      "民族职业技术学院（ETVC）2020 年与老挝建国阵线合作成立，位于万象，开设三年制高等职业课程，专注商务汉语，每年 50 个奖学金名额。2026—2027 学年招生中。",
    ogAlt: "民族职业技术学院校园主楼",
  },
  lo: {
    title: "ວິທະຍາໄລເຕັກນິກວິຊາຊີບຊົນເຜົ່າ (ETVC) | ຮຽນສອງພາສາ ພັດທະນາວິຊາຊີບ",
    description:
      "ວິທະຍາໄລເຕັກນິກວິຊາຊີບຊົນເຜົ່າ (ETVC) ຕັ້ງຢູ່ວຽງຈັນ, ສ້າງຕັ້ງປີ 2020. ສອນພາສາຈີນທຸລະກິດ 3 ປີ, ມອບ 50 ທຶນຕໍ່ປີ. ຮັບສະໝັກ 2026-2027.",
    ogAlt: "ອາຄານຫຼັກ ວິທະຍາໄລເຕັກນິກວິຊາຊີບຊົນເຜົ່າ",
  },
  en: {
    title: "Ethnic Technical and Vocational College (ETVC) | Vientiane, Laos",
    description:
      "ETVC is a three-year vocational college in Vientiane, Laos, teaching business Chinese. Founded 2020. 50 scholarships a year. 2026-2027 enrolment now open.",
    ogAlt: "ETVC main campus building in Vientiane, Laos",
  },
  ko: {
    title: "민족직업기술대학 (ETVC) | 라오스 비엔티안 3년제 직업대학",
    description:
      "민족직업기술대학(ETVC)은 비엔티안의 3년제 고등직업대학입니다. 비즈니스 중국어를 가르치며 매년 50명에게 장학금을 지급합니다. 2026-2027학년도 모집 중.",
    ogAlt: "라오스 비엔티안 민족직업기술대학 본관",
  },
};

export function buildMetadata(locale: Locale): Metadata {
  const copy = seoCopy[locale];
  const path = localePath(locale);
  const url = absoluteUrl(path);
  const ogLocale = {
    zh: "zh_CN",
    lo: "lo_LA",
    en: "en_US",
    ko: "ko_KR",
  }[locale];

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: copy.title,
      template: `%s | ${school.name[locale]}`,
    },
    description: copy.description,
    applicationName: "ETVC",
    generator: "Next.js",
    referrer: "origin-when-cross-origin",
    keywords: [
      school.name[locale],
      "ETVC",
      "Ethnic Technical and Vocational College",
      "民族职业技术学院",
      "ວິທະຍາໄລເຕັກນິກວິຊາຊີບຊົນເຜົ່າ",
      "민족직업기술대학",
      "老挝职业学校",
      "Vientiane vocational college",
      "business Chinese Laos",
      "ຮຽນພາສາຈີນ ວຽງຈັນ",
      "장학금 라오스 대학",
      "2026-2027 招生",
      "study in Laos",
    ],
    alternates: {
      canonical: url,
      languages: languageAlternates(),
    },
    openGraph: {
      type: "website",
      siteName: school.name[locale],
      title: copy.title,
      description: copy.description,
      url,
      locale: ogLocale,
      alternateLocale: locales
        .filter((code) => code !== locale)
        .map((code) =>
          ({ zh: "zh_CN", lo: "lo_LA", en: "en_US", ko: "ko_KR" })[code],
        ),
      images: [
        {
          // 专用分享封面：1200×630（1.91:1），微信 / WhatsApp / X / Telegram
          // 的标准卡片比例，145KB 也远低于各平台的抓取上限。
          // 直接用 1600×900 的站点大图会被裁掉两侧，且 266KB 在部分平台抓不到。
          url: absoluteUrl("/images/og-cover.jpg"),
          width: 1200,
          height: 630,
          type: "image/jpeg",
          alt: copy.ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.description,
      images: [absoluteUrl("/images/og-cover.jpg")],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    category: "education",
  };
}

/** 把 "6,300,000" 这类展示字符串转成结构化数据要的纯数字 */
function toAmount(value: string): string {
  return value.replace(/[^\d.]/g, "");
}

/**
 * JSON-LD 图（@graph）
 * 一张图里同时给出机构、网站、网页、课程、FAQ —— AI 引擎和传统爬虫都能直接解析。
 */
export function buildJsonLd(locale: Locale) {
  const url = absoluteUrl(localePath(locale));
  const orgId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;
  const courseId = `${SITE_URL}/#course`;

  /**
   * 机构实体（GEO 核心）。
   *
   * 生成式引擎判断「这是哪所学校」靠的就是这一段：
   * - name 用当前语言的正式全称，alternateName 补齐中/英/老/韩四种写法，
   *   让 AI 在四种语言的提问里都能对到同一个实体；
   * - address 拆到 streetAddress / locality / region / country，
   *   比塞一整个字符串更容易被结构化匹配；
   * - contactPoint 单独给出招生电话与可用语言，
   *   AI 回答「怎么联系招生办」时可以直接引用；
   * - hasCredential 说明授予的文凭层级，避免被误判成语言培训班。
   */
  const organization = {
    "@type": ["CollegeOrUniversity", "EducationalOrganization"],
    "@id": orgId,
    name: school.name[locale],
    alternateName: [
      "ETVC",
      "Ethnic Technical and Vocational College",
      "民族职业技术学院",
      "ວິທະຍາໄລເຕັກນິກວິຊາຊີບຊົນເຜົ່າ",
      "민족직업기술대학",
    ],
    legalName: "Ethnic Technical and Vocational College",
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/images/logo.png"),
      caption: `${school.name[locale]} logo`,
    },
    image: [
      absoluteUrl("/images/campus-hero.jpg"),
      absoluteUrl("/images/classroom.jpg"),
      absoluteUrl("/images/campus-group.jpg"),
    ],
    description: seoCopy[locale].description,
    slogan: school.slogan[locale],
    foundingDate: school.founded,
    foundingLocation: {
      "@type": "Place",
      name: "Vientiane, Lao PDR",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Vientiane",
        addressCountry: "LA",
      },
    },
    founder: {
      "@type": "Organization",
      name: school.partner[locale],
      alternateName: "Lao Front for National Development",
    },
    telephone: contact.phones.map((phone) => phone.tel),
    contactPoint: contact.phones.map((phone, i) => ({
      "@type": "ContactPoint",
      telephone: phone.tel,
      contactType: i === 0 ? "admissions" : "customer service",
      areaServed: ["LA", "CN", "KR"],
      availableLanguage: ["lo", "zh", "en", "ko"],
    })),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Ban Viengkham, Xaythany District",
      addressLocality: "Vientiane",
      addressRegion: "Vientiane Capital",
      addressCountry: "LA",
    },
    areaServed: [
      { "@type": "Country", name: "Laos" },
      { "@type": "Country", name: "China" },
      { "@type": "Country", name: "Korea" },
    ],
    knowsLanguage: ["lo", "zh", "en", "ko"],
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "Higher Diploma",
      educationalLevel: "Three-year higher vocational diploma",
      competencyRequired: "Business Chinese",
    },
    /** 只收真实主页；Facebook 搜索页不是机构实体，写进 sameAs 会污染实体对齐 */
    sameAs: /\/search\//.test(contact.facebook.href)
      ? []
      : [contact.facebook.href],
  };

  const website = {
    "@type": "WebSite",
    "@id": websiteId,
    url: SITE_URL,
    name: school.name[locale],
    inLanguage: locales.map((code) => localeMeta[code].htmlLang),
    publisher: { "@id": orgId },
  };

  const webPage = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: seoCopy[locale].title,
    description: seoCopy[locale].description,
    isPartOf: { "@id": websiteId },
    about: { "@id": orgId },
    inLanguage: localeMeta[locale].htmlLang,
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: absoluteUrl("/images/campus-hero.jpg"),
    },
  };

  const course = {
    "@type": "Course",
    "@id": courseId,
    name: academics.title[locale],
    description: `${academics.systemValue[locale]}。${academics.timeValue[locale]}。${academics.courses
      .map((c) => c.name[locale])
      .join("、")}。`,
    url: `${url}#academics`,
    inLanguage: localeMeta[locale].htmlLang,
    provider: { "@id": orgId },
    educationalCredentialAwarded: "Higher Diploma",
    timeRequired: "P3Y",
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "onsite",
      courseWorkload: "PT20H",
      location: {
        "@type": "Place",
        name: school.name[locale],
        address: {
          "@type": "PostalAddress",
          streetAddress: "Ban Viengkham",
          addressLocality: "Xaythany District",
          addressRegion: "Vientiane Capital",
          addressCountry: "LA",
        },
      },
    },
    offers: admissions.rows.map((row) => ({
      "@type": "Offer",
      name: row.year[locale],
      category: "Tuition",
      price: toAmount(row.annual),
      priceCurrency: "LAK",
      availability: "https://schema.org/InStock",
      url: `${url}#admission`,
    })),
  };

  const faqPage = {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    inLanguage: localeMeta[locale].htmlLang,
    isPartOf: { "@id": `${url}#webpage` },
    about: { "@id": orgId },
    mainEntity: faq.items.map((item) => ({
      "@type": "Question",
      name: item.q[locale],
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a[locale],
      },
    })),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [organization, website, webPage, course, faqPage],
  };
}

/** 供 llms.txt / 调试用的站点摘要 */
export const siteFacts = {
  announcement: announcement.text,
  quota: welfare.quota,
};

// ───────────────────────────────────────────────────────────────
// 文章（GEO 内容层）
// ───────────────────────────────────────────────────────────────

/**
 * 文章列表页地址。
 * 中文占根路径，其余语言带前缀 —— 与首页的 localePath 规则保持一致，
 * 这样 /blog 与 /lo/blog 是同一份内容的不同语言版本，而不是两条互不相干的 URL。
 */
export function articleIndexPath(locale: Locale): string {
  return locale === "zh" ? "/blog" : `/${locale}/blog`;
}

export function articlePath(locale: Locale, slug: string): string {
  return `${articleIndexPath(locale)}/${slug}`;
}

/** 文章的 hreflang 映射：四种语言各一条，x-default 指向中文 */
function articleAlternates(slug: string): Record<string, string> {
  const map: Record<string, string> = {};
  for (const code of locales) {
    map[localeMeta[code].htmlLang] = absoluteUrl(articlePath(code, slug));
  }
  map["x-default"] = absoluteUrl(articlePath("zh", slug));
  return map;
}

export function buildArticleMetadata(
  locale: Locale,
  article: Article,
): Metadata {
  const url = absoluteUrl(articlePath(locale, article.slug));
  const title = article.title[locale];
  const description = article.description[locale];
  const ogLocale = {
    zh: "zh_CN",
    lo: "lo_LA",
    en: "en_US",
    ko: "ko_KR",
  }[locale];

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords: [
      school.name[locale],
      "ETVC",
      ...article.title[locale].split(/[？?，,：:\s]+/).filter(Boolean),
    ],
    alternates: {
      canonical: url,
      languages: articleAlternates(article.slug),
    },
    openGraph: {
      type: "article",
      siteName: school.name[locale],
      title,
      description,
      url,
      locale: ogLocale,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      images: [
        {
          url: absoluteUrl("/images/og-cover.jpg"),
          width: 1200,
          height: 630,
          type: "image/jpeg",
          alt: school.name[locale],
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl("/images/og-cover.jpg")],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

/**
 * 文章页的 JSON-LD。
 *
 * 三个节点各有分工：
 * - Article   —— 告诉 AI「这是一篇有出处的文章」，author/publisher 指回机构实体，
 *                让引用能落到学校头上，而不是变成一条无主信息；
 * - BreadcrumbList —— 给出层级，搜索引擎用它替换掉 URL 那一行；
 * - FAQPage   —— 把文章里的问答拆成独立可摘录单元，这是 AI 最常直接引用的一块。
 *
 * 注意 Article 与 FAQPage 的 @id 都挂在文章 URL 下，避免与首页 #faq 撞车。
 */
export function buildArticleJsonLd(locale: Locale, article: Article) {
  const url = absoluteUrl(articlePath(locale, article.slug));
  const orgId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;
  const indexUrl = absoluteUrl(articleIndexPath(locale));

  const articleNode = {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: article.title[locale],
    description: article.description[locale],
    image: [
      absoluteUrl("/images/campus-hero.jpg"),
      absoluteUrl("/images/og-cover.jpg"),
    ],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: localeMeta[locale].htmlLang,
    isPartOf: { "@id": websiteId },
    mainEntityOfPage: { "@id": `${url}#webpage` },
    author: { "@id": orgId },
    publisher: { "@id": orgId },
    about: { "@id": orgId },
    articleSection: "Admissions",
    keywords: [
      school.name[locale],
      "ETVC",
      "tuition",
      "scholarship",
      "business Chinese",
    ].join(", "),
  };

  const webPage = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: article.title[locale],
    description: article.description[locale],
    inLanguage: localeMeta[locale].htmlLang,
    isPartOf: { "@id": websiteId },
    about: { "@id": orgId },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: absoluteUrl("/images/campus-hero.jpg"),
    },
    breadcrumb: { "@id": `${url}#breadcrumb` },
  };

  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: school.name[locale],
        item: absoluteUrl(localePath(locale)),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Q&A",
        item: indexUrl,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title[locale],
        item: url,
      },
    ],
  };

  const faqPage = {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    inLanguage: localeMeta[locale].htmlLang,
    isPartOf: { "@id": `${url}#webpage` },
    about: { "@id": orgId },
    mainEntity: article.faq.map((item) => ({
      "@type": "Question",
      name: item.q[locale],
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a[locale],
      },
    })),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [articleNode, webPage, breadcrumb, faqPage],
  };
}

/** 问答列表页的标题与描述（单独写，不与文章标题混用） */
const indexCopy: Record<Locale, { title: string; description: string }> = {
  zh: {
    title: "招生问答：ETVC 学费、奖学金与报名问题",
    description:
      "ETVC 学费、奖学金、报名材料、商务汉语课程的常见问题，每条都给出具体数字与出处。",
  },
  lo: {
    title: "ຄຳຖາມ-ຄຳຕອບ: ຄ່າຮຽນ ທຶນການສຶກສາ ແລະ ການສະໝັກ ETVC",
    description:
      "ຄຳຖາມທີ່ພົບເລື້ອຍກ່ຽວກັບຄ່າຮຽນ, ທຶນການສຶກສາ, ເອກະສານສະໝັກ ແລະ ຫຼັກສູດພາສາຈີນທຸລະກິດ ຂອງ ETVC, ພ້ອມຕົວເລກທີ່ຊັດເຈນ.",
  },
  en: {
    title: "ETVC admissions Q&A: tuition, scholarships and how to apply",
    description:
      "Common questions about ETVC tuition, scholarships, required documents and the business Chinese programme — each answered with concrete figures.",
  },
  ko: {
    title: "ETVC 입학 Q&A: 등록금·장학금·지원 방법",
    description:
      "ETVC 등록금, 장학금, 제출 서류, 비즈니스 중국어 과정에 대한 자주 묻는 질문을 구체적 수치와 함께 정리했습니다.",
  },
};

export function buildArticleIndexMetadata(locale: Locale): Metadata {
  const copy = indexCopy[locale];
  const url = absoluteUrl(articleIndexPath(locale));
  const languages: Record<string, string> = {};
  for (const code of locales) {
    languages[localeMeta[code].htmlLang] = absoluteUrl(articleIndexPath(code));
  }
  languages["x-default"] = absoluteUrl(articleIndexPath("zh"));

  return {
    metadataBase: new URL(SITE_URL),
    title: copy.title,
    description: copy.description,
    alternates: { canonical: url, languages },
    openGraph: {
      type: "website",
      siteName: school.name[locale],
      title: copy.title,
      description: copy.description,
      url,
      images: [
        {
          url: absoluteUrl("/images/og-cover.jpg"),
          width: 1200,
          height: 630,
          type: "image/jpeg",
          alt: school.name[locale],
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.description,
      images: [absoluteUrl("/images/og-cover.jpg")],
    },
    robots: { index: true, follow: true },
  };
}

/** 文章列表页的 JSON-LD：CollectionPage + ItemList，告诉 AI 这是一组同主题文章 */export function buildArticleIndexJsonLd(locale: Locale, items: Article[]) {
  const url = absoluteUrl(articleIndexPath(locale));
  const orgId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: `Q&A | ${school.name[locale]}`,
        inLanguage: localeMeta[locale].htmlLang,
        isPartOf: { "@id": websiteId },
        about: { "@id": orgId },
      },
      {
        "@type": "ItemList",
        "@id": `${url}#list`,
        itemListElement: items.map((article, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: absoluteUrl(articlePath(locale, article.slug)),
          name: article.title[locale],
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: school.name[locale],
            item: absoluteUrl(localePath(locale)),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Q&A",
            item: url,
          },
        ],
      },
    ],
  };
}

// ───────────────────────────────────────────────────────────────
// 专业介绍页（/programs/<slug>）
// 与首页、文章列表同一套规则：中文占根路径，其余语言带前缀；
// 四种语言互相声明 hreflang，避免被当成重复内容。
// ───────────────────────────────────────────────────────────────

export function programPath(locale: Locale, slug: string): string {
  return locale === "zh" ? `/programs/${slug}` : `/${locale}/programs/${slug}`;
}

/** 专业页的 hreflang 映射 */
export function programAlternates(slug: string): Record<string, string> {
  const map: Record<string, string> = {};
  for (const code of locales) {
    map[localeMeta[code].htmlLang] = absoluteUrl(programPath(code, slug));
  }
  map["x-default"] = absoluteUrl(programPath("zh", slug));
  return map;
}

const programCopy: Record<Locale, { title: string; description: string }> = {
  zh: {
    title: "平面设计与媒体设计专业｜高等职业教育第 5 级（12+3）| 民族职业技术学院 ETVC",
    description:
      "ETVC 平面设计与媒体设计专业：三年制高职第 5 级课程，26 个教学模块、4,096 学时，含 1,152 学时企业实习。涵盖摄影、印刷媒体设计、二维动画、网页与界面设计、网络广告与包装设计。",
  },
  en: {
    title: "Graphic and Media Design | Level 5 (12+3) | ETVC Vientiane",
    description:
      "ETVC's Graphic and Media Design programme: three years at Level 5, 26 modules and 4,096 study hours including 1,152 hours of internship — photography, print, 2D animation, web and app design, online ads and packaging.",
  },
  lo: {
    title: "ການອອກແບບກຣາຟິກ ແລະ ສື່ | ລະດັບ 5 (12+3) | ETVC",
    description:
      "ສາຂາການອອກແບບກຣາຟິກ ແລະ ສື່ ຂອງ ETVC: ຮຽນ 3 ປີ ລະດັບ 5, 26 ມອດູນ, 4.096 ຊົ່ວໂມງ ລວມການຝຶກງານ 1.152 ຊົ່ວໂມງ.",
  },
  ko: {
    title: "그래픽·미디어 디자인 전공 | 5급(12+3) | ETVC 비엔티안",
    description:
      "ETVC 그래픽·미디어 디자인 전공: 3년제 5급 과정, 26개 모듈, 총 4,096시간(현장 실습 1,152시간 포함). 사진, 인쇄, 2D 애니메이션, 웹·앱 디자인, 온라인 광고, 패키지 디자인.",
  },
};

export function buildProgramMetadata(locale: Locale, slug: string): Metadata {
  const copy = programCopy[locale];
  const url = absoluteUrl(programPath(locale, slug));

  return {
    metadataBase: new URL(SITE_URL),
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical: url,
      languages: programAlternates(slug),
    },
    openGraph: {
      type: "website",
      siteName: school.name[locale],
      title: copy.title,
      description: copy.description,
      url,
      images: [
        {
          url: absoluteUrl("/images/og-cover.jpg"),
          width: 1200,
          height: 630,
          type: "image/jpeg",
          alt: school.name[locale],
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.description,
      images: [absoluteUrl("/images/og-cover.jpg")],
    },
    robots: { index: true, follow: true },
  };
}

/** 专业页的 JSON-LD：Course + BreadcrumbList */
export function buildProgramJsonLd(
  locale: Locale,
  program: { slug: string; name: string; description: string },
) {
  const url = absoluteUrl(programPath(locale, program.slug));
  const orgId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id": `${url}#course`,
        name: program.name,
        description: program.description,
        url,
        inLanguage: localeMeta[locale].htmlLang,
        provider: { "@id": orgId },
        educationalCredentialAwarded: "TVET technician diploma, Level 5 (12+3)",
        timeRequired: "P3Y",
        teaches: [
          "Photography",
          "Print media design",
          "2D animation",
          "Exhibition design",
          "Web design",
          "App interface design",
          "Online advertising design",
          "Packaging design",
        ],
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "full-time",
          courseWorkload: "PT3370H",
          location: { "@id": orgId },
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: school.name[locale],
            item: absoluteUrl(localePath(locale)),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: program.name,
            item: url,
          },
        ],
      },
    ],
  };
}
