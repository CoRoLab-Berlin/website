
import Link from "next/link";
import { Img } from "./Img";
import { PartnerLogos } from "./PartnerLogos";
import type { Partner } from "@/lib/schemas";

// Literal class names so Tailwind generates them (no `object-${x}`).
export const objectPosition: Record<string, string> = {
  top: "object-top",
  center: "object-center",
  bottom: "object-bottom",
};

export type BadgeTone = "accent" | "muted" | "outline";

const badgeClass: Record<BadgeTone, string> = {
  accent: "bg-accent text-strong-alt",
  muted: "bg-ink-800 text-strong",
  outline: "border border-ink-600 text-ink-300",
};

type Props = {
  title: string;
  description?: string;
  image?: string;
  href?: string;
  external?: boolean;
  meta?: string;
  badge?: string;
  badgeTone?: BadgeTone;
  imagePosition?: string;
  partners?: Partner[];
  compactPartners?: boolean;
};

export function Badge({
  children,
  tone = "accent",
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
}) {
  return (
    <span className={`rounded px-2 py-0.5 text-xs font-semibold ${badgeClass[tone]}`}>
      {children}
    </span>
  );
}

/** Generic tile used for projects, hardware, work and teaching. */
export function Card({
  title,
  description,
  image,
  href,
  external,
  meta,
  badge,
  badgeTone,
  imagePosition = "center",
  partners,
  compactPartners,
}: Props) {
  const inner = (
    <>
      {image && (
        <div className="relative aspect-[3/2] overflow-hidden bg-ink-900">
          <Img
            src={image}
            alt=""
            className={`h-full w-full object-cover ${objectPosition[imagePosition] ?? "object-center"} transition duration-300 group-hover:scale-105`}
          />

          <PartnerLogos partners={partners} compact={compactPartners} />
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        {(meta || badge) && (
          <p className="flex flex-wrap items-center gap-2 text-sm text-accent">
            {meta}
            {badge && <Badge tone={badgeTone}>{badge}</Badge>}
          </p>
        )}

        <h3 className="mt-1 text-lg font-semibold text-strong">
          {title}
        </h3>

        {description && (
          <p className="mt-2 line-clamp-4 text-sm text-ink-300">
            {description}
          </p>
        )}
        {!image && compactPartners && partners?.length ? (
          <div className="mt-3 flex justify-end">
            <PartnerLogos partners={partners} compact overlay={false} />
          </div>
        ) : null}
      </div>
    </>
  );

  const cls =
    "group flex flex-col overflow-hidden rounded-xl border border-ink-800 bg-ink-900/60 transition hover:border-accent/60";

  if (!href) return <div className={cls}>{inner}</div>;

  if (external)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );

  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function CardGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto mt-12 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {children}
    </div>
  );
}
