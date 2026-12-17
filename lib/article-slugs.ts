/**
 * 文章 slug 清单（只有字符串，不含正文）。
 *
 * 单独放一个文件是为了给 middleware 用：中间件要在路由层判定
 * 「/blog/xxx 到底存不存在」，如果直接 import lib/articles.ts，
 * 整套四语正文都会被打进边缘函数，体积和冷启动都吃亏。
 *
 * ⚠️ 新增文章时，这里和 lib/articles.ts 必须同时更新。
 *    articles.ts 在模块加载时会做一致性校验，漏改会直接构建失败，
 *    不会出现「页面存在但被中间件 404」这种线上才发现的问题。
 */
export const ARTICLE_SLUGS = [
  "etvc-tuition",
  "etvc-scholarships",
  "how-to-apply-etvc",
  "business-chinese-in-laos",
  "business-chinese-vs-general-chinese",
  "what-is-etvc",
  "class-schedule",
  "business-chinese-curriculum",
  "tuition-total-and-instalments",
  "application-documents",
  "after-graduation-paths",
  // 最近写的 15 篇（7 中文 + 8 英文），按原文语言直接发布
  "zh-a12-teaching-language",
  "zh-d03-after-apply-contact",
  "zh-h01-admissions-assistant",
  "zh-h02-application-form",
  "zh-g01-campus-gallery",
  "zh-a01-school-motto",
  "zh-c01-address-contact",
  "en-a02-when-founded",
  "en-a05-three-missions",
  "en-a06-what-ethnic-means",
  "en-a01-school-motto",
  "en-b01-zero-beginner",
  "en-d03-after-you-apply",
  "en-h02-application-form",
  "en-g01-campus-gallery",
] as const;

export type ArticleSlug = (typeof ARTICLE_SLUGS)[number];

export const ARTICLE_SLUG_SET: ReadonlySet<string> = new Set(ARTICLE_SLUGS);
