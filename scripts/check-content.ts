/**
 * Validates every file in /content. Run by `npm run build` and by the GitHub
 * check on every change, so a typo can never break the live site.
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import { defaultLang, locales } from "../src/lib/i18n";
import * as S from "../src/lib/schemas";

const CONTENT_DIR = path.join(process.cwd(), "content");

const errors: string[] = [];
const warnings: string[] = [];

function check(schema: any, lang: string, rel: string) {
  const filePath = path.join(CONTENT_DIR, `${rel}_${lang}.md`);
  try {
    const fm = matter(fs.readFileSync(filePath, "utf8"));
    const r = schema.safeParse(fm.data);
    if (!r.success) {
      const msgs = r.error.issues
        .map((i: z.ZodIssue) => `  - field "${i.path.join(".") || "(top)"}": ${i.message}`)
        .join("\n");
      errors.push(`Content error in content/${rel}_${lang}.md\n${msgs}`);
    }
    return fm;
  } catch (e) {
    errors.push((e as Error).message);
  }
}

interface FileEntry { rel: string; lang: string; }
const files: FileEntry[] = [];

const subdirs = fs.readdirSync(CONTENT_DIR).filter(
  (d) => fs.statSync(path.join(CONTENT_DIR, d)).isDirectory()
);

for (const subdir of subdirs) {
  const fullDir = path.join(CONTENT_DIR, subdir);
  for (const f of fs.readdirSync(fullDir)) {
    if (fs.statSync(path.join(fullDir, f)).isDirectory()) {
      errors.push(`content/${subdir}/${f}: subdirectories not allowed`);
      continue;
    }
    const match = f.match(/^(.+)(_([a-z]{2})\.md|\.bib)$/);
    if (f.startsWith("__") || f == "publications.bib") { // whitelist files with __ and publications.bib
      continue;
    }
    else if (match) {
      files.push({ rel: path.join(subdir, match[1]), lang: match[3] });
    }
    else if (f.endsWith(".md")) {
      errors.push(`content/${subdir}/${f}: file must have _en or _de suffix`);
    } else {
      errors.push(`content/${subdir}/${f}: only .md files allowed`);
    }
  }
}

for (const f of fs.readdirSync(CONTENT_DIR)) {
  if (fs.statSync(path.join(CONTENT_DIR, f)).isFile()) {
    const match = f.match(/^(.+)_([a-z]{2})\.md$/);
    if (match) files.push({ rel: match[1], lang: match[2] });
  }
}

const filesByLang: Record<string, Set<string>> = {};
for (const lang of locales) filesByLang[lang] = new Set();
for (const f of files) filesByLang[f.lang]?.add(f.rel);

for (const f of files) {
  const { rel, lang } = f;
  const parts = rel.split(path.sep);
  const filename = parts[parts.length - 1];

  if (rel === "site") check(S.site, lang, rel);
  else if (rel === "pages/home") check(S.home, lang, rel);
  else if (parts[0] === "pages") check(S.page, lang, rel);
  else if (filename === "_index") check(S.section, lang, rel);
  else if (parts[0] in S.collections) check((S.collections as any)[parts[0]], lang, rel);
  else errors.push(`content/${rel}_${lang}.md: unknown location (folder "${parts[0]}")`);
}

const slugs = (dir: string): string[] => {
  const set = new Set<string>();
  const d = path.join(CONTENT_DIR, dir);
  if (!fs.existsSync(d)) return [];
  for (const f of fs.readdirSync(d)) {
    const match = f.match(/^(.+)_([a-z]{2})\.md$/);
    if (match && !match[1].startsWith("_")) set.add(match[1]);
  }
  return [...set].sort();
};

const rels = new Set(files.filter((f) => f.lang === defaultLang).map((f) => f.rel));
for (const rel of rels) {
  for (const lang of locales.filter((l) => l !== defaultLang)) {
    if (!filesByLang[lang]?.has(rel)) {
      warnings.push(`content/${rel}_${lang}.md not translated yet (English will be shown)`);
    }
  }
}

const mdFiles = files.filter(f => f.lang);

const publicDir = path.join(process.cwd(), "public");
for (const { rel, lang } of mdFiles) {
  const filePath = path.join(CONTENT_DIR, `${rel}_${lang}.md`);
  const fm = matter(fs.readFileSync(filePath, "utf8"));
  const refs: string[] = [];
  const visit = (v: unknown) => {
    if (typeof v === "string" && /\.(jpe?g|png|svg|webp|gif|pdf)$/i.test(v) && !/^https?:/.test(v)) refs.push(v);
    else if (Array.isArray(v)) v.forEach(visit);
    else if (v && typeof v === "object") Object.values(v).forEach(visit);
  };
  visit(fm.data);
  for (const m of fm.content.matchAll(/!?\[[^\]]*\]\(([^)\s]+)\)/g))
    if (/\.(jpe?g|png|svg|webp|gif|pdf)$/i.test(m[1]) && !/^https?:/.test(m[1])) refs.push(m[1]);
  for (const r of refs) {
    const full = path.join(publicDir, r.replace(/^\/+/, ""));
    const dir = path.dirname(full);
    const exact = fs.existsSync(dir) && fs.readdirSync(dir).includes(path.basename(full));
    if (!exact) warnings.push(`content/${rel}_${lang}.md: file "${r}" not found in /public (check upper/lower case)`);
  }
}

warnings.forEach((w) => console.warn("⚠ ", w));
if (errors.length) {
  console.error("\n✖ Content problems found:\n");
  errors.forEach((e) => console.error(e + "\n"));
  process.exit(1);
}
console.log(`✔ Content OK (${locales.join(", ")})`);