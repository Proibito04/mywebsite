import { getCollection, type CollectionEntry } from "astro:content";
import type { Locale } from "../data/profile";

type BlogPost = CollectionEntry<"blog">;

export function blogIndexPath(locale: Locale) {
  return locale === "it" ? "/it/blog" : "/blog";
}

export function blogPostPath(post: BlogPost) {
  return `${blogIndexPath(post.data.locale)}/${post.data.slug}`;
}

export async function getBlogPosts(locale: Locale) {
  const posts = await getCollection("blog", ({ data }) => data.locale === locale);
  return posts.sort((a, b) =>
    Number(b.data.featured) - Number(a.data.featured) ||
    b.data.pubDate.getTime() - a.data.pubDate.getTime() ||
    a.data.slug.localeCompare(b.data.slug, "en")
  );
}

export async function getBlogArticlePaths(locale: Locale) {
  const posts = await getCollection("blog");
  const otherLocale = locale === "it" ? "en" : "it";
  const translations = new Map(
    posts.filter(post => post.data.locale === otherLocale)
      .map(post => [post.data.slug, blogPostPath(post)]),
  );
  return posts.filter(post => post.data.locale === locale).map(post => ({
    params: { slug: post.data.slug },
    props: { post, alternatePath: translations.get(post.data.slug) },
  }));
}
