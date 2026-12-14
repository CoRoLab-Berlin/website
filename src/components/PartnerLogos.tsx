
import { Img } from "./Img";
import type { Partner } from "@/lib/schemas";

type Props = {
  partners?: Partner[];
  large?: boolean;
  clickable?: boolean;
  compact?: boolean;
  overlay?: boolean;
};

export function PartnerLogos({
  partners,
  large = false,
  clickable = false,
  compact = false,
  overlay = true,
}: Props) {
  if (!partners?.length) return null;

  return (
    <div
      className={`flex max-w-[calc(100%-1rem)] flex-wrap items-center justify-end gap-3 rounded-md bg-white/90 px-3 py-2 shadow-sm ${
        overlay ? "absolute bottom-2 right-2 z-10" : "w-fit"
      }`}
    >
      {partners.map((partner, index) => {
        const logo = (
          <Img
            src={partner.logo}
            alt={partner.name}
            className={`w-auto object-contain ${
              large
                ? (compact ? "h-[1.6rem] max-w-[96px]" : "h-8 max-w-[120px]")
                : (compact ? "h-[1.2rem] max-w-[72px]" : "h-6 max-w-[90px]")
            }`}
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
