import type { BadgeTone } from "@/components/Card";
import { hardwareStatus, type Hardware, type Site } from "./schemas";

type Status = NonNullable<Hardware["status"]>;

const tone: Record<Status, BadgeTone> = { Active: "accent", Retired: "muted", Archived: "outline" };

/** Badge text and colour for a robot's status (labels from site_<lang>.md → ui.hardwareStatus). */
export function statusBadge(site: Site, status: Hardware["status"]) {
  if (!status) return {};
  return { badge: site.ui.hardwareStatus?.[status] ?? status, badgeTone: tone[status] };
}

/** Active first, then Retired, Archived, no status; within a status by `order`, then slug. */
export function sortHardware<T extends { slug: string; data: Hardware }>(list: T[]) {
  const rank = (s: Hardware["status"]) => (s ? hardwareStatus.indexOf(s) : hardwareStatus.length);
  return [...list].sort(
    (a, b) =>
      rank(a.data.status) - rank(b.data.status) ||
      (a.data.order ?? 1e6) - (b.data.order ?? 1e6) ||
      a.slug.localeCompare(b.slug),
  );
}
