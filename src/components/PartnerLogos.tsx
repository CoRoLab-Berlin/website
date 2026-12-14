
import { Img } from "./Img";
import type { Hardware } from "@/lib/schemas";

export type Partner = NonNullable<Hardware["partners"]>[number];

type Props = {
  partners?: Partner[];
  large?: boolean;
  clickable?: boolean;
};

export function PartnerLogos({
  partners,
  large = false,
  clickable = false,
}: Props) {
  if (!partners?.length) return null;

  return (
    <div
      className="absolute bottom-2 right-2 z-10 flex max-w-[calc(100%-1rem)] flex-wrap items-center justify-end gap-3 rounded-md bg-white/90 px-3 py-2 shadow-sm"
    >
      {partners.map((partner, index) => {
        const logo = (
          <Img
            src={partner.logo}
            alt={partner.name}
            className={
              large
                ? "h-8 w-auto max-w-[120px] object-contain"
                : "h-6 w-auto max-w-[90px] object-contain"
            }
          />
        );

        return clickable && partner.url ? (
          <a
            key={index}
            href={partner.url}
            target="_blank"
            rel="noopener noreferrer"
            title={partner.name}
            className="transition hover:opacity-70"
          >
            {logo}
          </a>
        ) : (
          <span key={index} title={partner.name}>
            {logo}
          </span>
        );
      })}
    </div>
  );
}
