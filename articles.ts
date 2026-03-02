import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

export type ArticleMeta = {
  slug: string;
  title: string;
  category: string;
  author: string;
  date: string;
  excerpt: string;
};

const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");

export function getAllArticles(): ArticleMeta[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".md"));

  const items = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const full = fs.readFileSync(path.join(ARTICLES_DIR, file), "utf-8");
    const { data } = matter(full);

    return {
      slug,
      title: String(data.title ?? slug),
      category: String(data.category ?? "News"),
      author: String(data.author ?? "The Analyst Desk Network"),
      date: String(data.date ?? ""),
      excerpt: String(data.excerpt ?? ""),
    } satisfies ArticleMeta;
  });

  // newest first
  return items.sort((a, b) => (b.date || "").localeCompare(a.date || ""));
}

export function getArticle(slug: string): { meta: ArticleMeta; html: string } {
  const file = path.join(ARTICLES_DIR, `${slug}.md`);
  const raw = fs.readFileSync(file, "utf-8");
  const { data, content } = matter(raw);

  const meta: ArticleMeta = {
    slug,
    title: String(data.title ?? slug),
    category: String(data.category ?? "News"),
    author: String(data.author ?? "The Analyst Desk Network"),
    date: String(data.date ?? ""),
    excerpt: String(data.excerpt ?? ""),
  };

  const html = marked.parse(content) as string;
  return { meta, html };
}
