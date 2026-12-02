import { listPage } from "@/lib/collection-pages";
import { Card } from "@/components/Card";

export function teachingCardRenderer(entry: any, lang: string) {
  const name = "teaching";
  const hasPage = !!entry.body;
  const external = !hasPage && entry.data.link;
  return (
    <Card
      key={entry.slug}
      title={entry.data.title as string}
      meta={[entry.data.semester, entry.data.sws ? `${entry.data.sws}` : ""].filter(Boolean).join(" · ")}
      description={entry.data.description as string}
      image={entry.data.image as string}
      href={hasPage ? `/${lang}/${name}/${entry.slug}/` : external ? (external as string) : undefined}
      external={!!external}
    />
  );
}
export default listPage("teaching", teachingCardRenderer);
