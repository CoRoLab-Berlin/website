import { Children, isValidElement, type ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Image, Paragraph, PhrasingContent, Root, RootContent } from "mdast";
import { asset } from "@/lib/assets";

const YT = /^https?:\/\/(?:www\.|m\.)?(?:youtube\.com\/watch\?(?:.*&)?v=|youtu\.be\/)([\w-]{6,})/;

// Small gallery for videos and extra pictures (compactMedia). The img rules live here because
// the img component cannot tell whether it sits in the gallery or in running text.
const MEDIA_GRID = [
  "not-prose",
  "clear-both",
  "my-6",
  "grid",
  "gap-4",
  "sm:grid-cols-2",
  "lg:grid-cols-3",
  "[&_a]:block",
  "[&_img]:aspect-[4/3]",
  "[&_img]:w-full",
  "[&_img]:rounded-lg",
  "[&_img]:object-cover",
];

const isBlank = (n: PhrasingContent) => n.type === "break" || (n.type === "text" && !n.value.trim());

/** Grid cells for a paragraph that holds only YouTube links or only pictures; otherwise null. */
function mediaCells(p: Paragraph): RootContent[] | null {
  const kids = p.children.filter((n) => !isBlank(n));
  if (kids.length === 0) return null;
  // one cell per video (links may sit on consecutive lines)
  if (kids.every((n) => n.type === "link" && YT.test(n.url)))
    return kids.map((link) => ({ type: "paragraph", children: [link] }));
  // one cell per picture, linked to the full-size file
  if (kids.every((n) => n.type === "image"))
    return (kids as Image[]).map((img) => ({
      type: "paragraph",
      children: [{ type: "link", url: img.url, children: [img] }],
    }));
  return null;
}

/** Wraps each run of consecutive video/picture paragraphs in one gallery div. */
function remarkMediaGrid() {
  return (tree: Root) => {
    const out: RootContent[] = [];
    let grid: { children: RootContent[] } | null = null;
    for (const node of tree.children) {
      const cells = node.type === "paragraph" ? mediaCells(node) : null;
      if (!cells) {
        grid = null;
        out.push(node);
        continue;
      }
      if (!grid) {
        grid = { children: [] };
        out.push({
          type: "mediaGrid",
          data: { hName: "div", hProperties: { className: MEDIA_GRID } },
          children: grid.children,
        } as unknown as RootContent);
      }
      grid.children.push(...cells);
    }
    tree.children = out;
  };
}

/**
 * Renders editor-written markdown. Relative image/file paths get the site base path.
 * `compactMedia` shows videos and picture-only paragraphs as a small gallery instead of full width.
 * A YouTube link on its own line becomes an embedded video; `[Caption](youtube-link)` adds a caption.
 */
export function Markdown({
  children,
  className = "",
  compactMedia = false,
}: {
  children: string;
  className?: string;
  compactMedia?: boolean;
}) {
  if (!children) return null;
  return (
    <div className={`prose prose-site max-w-none ${className}`}>
      <ReactMarkdown
        remarkPlugins={compactMedia ? [remarkGfm, remarkMediaGrid] : [remarkGfm]}
        urlTransform={(url) => url}
        components={{
          // A YouTube link on a line of its own becomes an embedded video.
          p: ({ children }) => {
            const kids = Children.toArray(children);
            const only = kids.length === 1 ? kids[0] : null;
            const link = isValidElement(only) ? (only.props as { href?: string; children?: ReactNode }) : undefined;
            const id = link?.href?.match(YT)?.[1];
            if (id) {
              const label = link?.children;
              // a bare URL is its own link text: no caption then
              const caption = typeof label === "string" && (label === link?.href || YT.test(label)) ? undefined : label;
              return (
                <figure className={compactMedia ? "not-prose" : "not-prose my-6"}>
                  <div className="aspect-video overflow-hidden rounded-lg">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${id}`}
                      title={typeof caption === "string" ? caption : "YouTube video"}
                      className="h-full w-full"
                      loading="lazy"
                      allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                  {caption && <figcaption className="mt-2 text-sm text-ink-300">{caption}</figcaption>}
                </figure>
              );
            }
            return <p>{children}</p>;
          },
          // eslint-disable-next-line @next/next/no-img-element
          img: ({ src, alt }) => <img src={asset(typeof src === "string" ? src : "")} alt={alt ?? ""} loading="lazy" className="rounded-lg" />,
          a: ({ href, children }) => {
            const h = typeof href === "string" ? href : "";
            const ext = /^https?:/.test(h);
            return (
              <a href={asset(h)} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {children}
              </a>
            );
          },
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
