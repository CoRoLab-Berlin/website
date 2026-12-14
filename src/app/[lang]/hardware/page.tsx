
import { notFound } from "next/navigation";
import { Card, CardGrid } from "@/components/Card";
import { NotTranslated, PageHeading } from "@/components/PageHeading";
import { excerpt, getCollection, getSection, getSite } from "@/lib/content";
import { sortHardware, statusBadge } from "@/lib/hardware";
import { isLang } from "@/lib/i18n";

/** Overview: one tile per robot (Active first), each opening its detail page. */
export default async function Hardware({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  const site = getSite(lang);
  const section = getSection(lang, "hardware");
  const entries = sortHardware(getCollection("hardware", lang));
  const fallback = section?.fallback || entries.some((e) => e.fallback);

  return (
    <div>
      <PageHeading
        title={section?.data.title ?? site.nav.hardware}
        intro={section?.data.description}
      />

      {fallback && <NotTranslated text={site.ui.notTranslated} />}

      <CardGrid>
        {entries.map((e) => (
          <Card
            key={e.slug}
            title={e.data.title}
            description={e.data.description ?? excerpt(e.body)}
            image={e.data.image}
            imagePosition={e.data.imagePosition}
            partners={e.data.partners}
            href={`/${lang}/hardware/${e.slug}/`}
            {...statusBadge(site, e.data.status)}
          />
        ))}
      </CardGrid>
    </div>
  );
}
