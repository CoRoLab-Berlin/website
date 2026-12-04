// build-bib.ts
import { readFileSync, writeFileSync } from 'node:fs'
import core from '@citation-js/core'
import '@citation-js/plugin-bibtex'
import '@citation-js/plugin-csl'

const { Cite } = core as any

const BIB_PATH = './content/publications/_publications.bib'
const OUT_DIR = './content/publications'

type Section = { title: string; types: string[] }
type Group = { idx: number, slug: string; title: string; types: string[]; sections?: Section[] }

const THESIS_SECTIONS: Section[] = [
  { title: 'PhD Theses', types: ['PhD Thesis'] },
  { title: 'Master and Diploma Theses', types: ['MA Thesis', 'Diploma Thesis'] },
  { title: 'Bachelor and Prediploma Theses', types: ['BA Thesis', 'Prediploma Thesis'] },
]
// CSL types produced by the BibTeX plugin
const GROUPS: Group[] = [
  { idx: 0, slug: 'journal_en', title: 'Journal Articles', types: ['article-journal', 'chapter'] }, // @article, @incollection
  { idx: 1, slug: 'conference_en', title: 'Conference Papers', types: ['paper-conference'] },         // @inproceedings
  { idx: 2, slug: 'theses_en', title: 'Theses', types: ['thesis'], sections: THESIS_SECTIONS },              // @thesis
  { idx: 3, slug: 'reports_en', title: 'Abstracts, Reports, Posters & other', types: ['report'] },            // @techreport (+ fallback)
]
const FALLBACK = GROUPS[GROUPS.length - 1]

const htmlToMarkdown = (html: string): string =>
  "1. " + html
    .replace(/<i>([\s\S]*?)<\/i>/g, '*$1*')
    .replace(/<b>([\s\S]*?)<\/b>/g, '**$1**')
    .replace(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, '[$2]($1)')
    .replace(/<[^>]+>/g, '') // strip remaining tags (csl-entry divs etc.)
    // autolink bare URLs/DOIs that aren't already part of a markdown link
    .replace(/(?<![(<\[])(https?:\/\/[^\s<>)\]]*[^\s<>)\].,;])/g, '<$1>')
    .replace(/&#38;|&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim()

const dateKey = (e: any): number => {
  const [y, m = 0, d = 0] = e.issued?.['date-parts']?.[0] ?? []
  return y ? y * 10000 + m * 100 + d : 0
}

var bib_file_contents = readFileSync(BIB_PATH, 'utf-8')
bib_file_contents = bib_file_contents.replaceAll("phdthesis", "PhD Thesis")  // correct the butchered export!
const cite = new Cite(bib_file_contents)
const entries: any[] = cite.data // CSL-JSON, one object per bib entry

// Assign each entry to a group
const buckets = new Map<string, any[]>(GROUPS.map((g) => [g.slug, []]))
for (const entry of entries) {
  const group = GROUPS.find((g) => g.types.includes(entry.type)) ?? FALLBACK
  if (group === FALLBACK && !FALLBACK.types.includes(entry.type)) {
    console.warn(`"${entry.id}" has CSL type "${entry.type}" -> placed in "${FALLBACK.title}"`)
  }
  buckets.get(group.slug)!.push(entry)
}


for (const group of GROUPS) {
  const items = buckets.get(group.slug)!
  if (items.length === 0) continue

  // Format each group as a whole so APA sorting and 2020a/2020b disambiguation work within it
  const formatted: [string, string][] = new Cite(items).format('bibliography', {
    format: 'html',
    template: 'apa',
    lang: 'en-US',
    asEntryArray: true,
  })

  // sort by date per group.
  const byId = new Map(items.map((e) => [e.id, e]))
  formatted.sort(([a], [b]) => dateKey(byId.get(b)) - dateKey(byId.get(a)))

  // format as markdown.
  const renderList = (rows: [string, string][]) =>
    rows.map(([, html]) => htmlToMarkdown(html)).join('\n\n')

  let body: string
  if (group.sections) {  // sorting the thesis types.
    const known = group.sections.flatMap((s) => s.types)
    const parts = group.sections
      .map((s) => {
        const rows = formatted.filter(([id]) => s.types.includes(byId.get(id)?.genre))
        return rows.length ? `## ${s.title}\n\n${renderList(rows)}` : ''
      })
      .filter(Boolean)

    const rest = formatted.filter(([id]) => !known.includes(byId.get(id)?.genre))
    for (const [id] of rest) console.warn(`"${id}" has an unknown thesis type: "${byId.get(id)?.genre}"`)
    if (rest.length) parts.push(`### Other Theses\n\n${renderList(rest)}`)

    body = parts.join('\n\n')
  } else {
    body = renderList(formatted)
  }

  const yaml_header = `---
title: ${group.title}
order: ${group.idx}
---`
  writeFileSync(`${OUT_DIR}/${group.slug}.md`, `${yaml_header}\n\n${body}\n`)
  console.log(`${group.title}.md: ${items.length} entries`)
}