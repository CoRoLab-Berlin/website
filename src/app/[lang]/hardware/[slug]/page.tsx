
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge, objectPosition } from "@/components/Card";
import { Img } from "@/components/Img";
import { PartnerLogos } from "@/components/PartnerLogos";
import { Markdown } from "@/components/Markdown";
import { NotTranslated } from "@/components/PageHeading";
import { allSlugs, excerpt, getEntry, getSite } from "@/lib/content";
import { statusBadge } from "@/lib/hardware";
import { isLang, locales } from "@/lib/i18n";

type Params = {
  params: Promise<{ lang: string; slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    allSlugs("hardware").map((slug) => ({ lang, slug }))
  );
}

export async function generateMetadata({ params }: Params) {
  const { lang, slug } = await params;
  const e = isLang(lang) ? getEntry("hardware", lang, slug) : null;

  return {
    title: e?.data.title,
    description: e && (e.data.description ?? excerpt(e.body)),
  };
}

/** One robot: image on the left, intro, Technical Specification, Sensors, Links, video/photo gallery. */
export default async function HardwareDetail({ params }: Params) {
  const { lang, slug } = await params;

  if (!isLang(lang)) notFound();

  const e = getEntry("hardware", lang, slug);

  if (!e) notFound();

  const site = getSite(lang);
  const { badge, badgeTone } = statusBadge(site, e.data.status);

  return (
    <article className="mx-auto max-w-5xl">
      <Link
        href={`/${lang}/hardware/`}
        className="text-sm text-accent hover:underline"
      >
        ← {site.nav.hardware}
      </Link>

      <h1 className="mt-4 text-4xl font-bold text-strong">
        {e.data.title}
      </h1>

      {badge && (
        <p className="mt-3">
          <Badge tone={badgeTone}>{badge}</Badge>
        </p>
      )}

      {e.fallback && <NotTranslated text={site.ui.notTranslated} />}

      <div className="mt-8 flow-root">
        {e.data.image && (
          <div className="relative mb-6 aspect-[4/3] w-full overflow-hidden rounded-xl md:float-left md:mb-4 md:mr-8 md:w-2/5 lg:w-1/3">

            <Img
              src={e.data.image}
              alt={e.data.title}
              className={`h-full w-full object-cover ${
                objectPosition[e.data.imagePosition ?? "center"] ??
                "object-center"
              }`}
            />

            <PartnerLogos
              partners={e.data.partners}
              large
              clickable
            />

          </div>
        )}

        {/* flow-root: lists beside the floated image keep their nested indentation */}
        <Markdown compactMedia className="[&>ul]:flow-root">
          {e.body}
        </Markdown>
      </div>
    </article>
  );
}
