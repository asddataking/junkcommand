import { Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { getGbpMapsHref, getGbpReviewHref } from "@/lib/constants";

export function GoogleReviewCta({
  placeName,
}: {
  placeName?: string;
}) {
  const where = placeName ? ` in ${placeName}` : " in the Blue Water Area";

  return (
    <div className="rounded-[2px] border border-[rgba(0,135,255,0.35)] bg-[#080B0F] p-6 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-bright">
        Google reviews
      </p>
      <h2 className="mt-2 font-display text-2xl tracking-[0.08em] text-white sm:text-3xl">
        FOUND US FOR JUNK REMOVAL{placeName ? ` NEAR ${placeName.toUpperCase()}` : ""}?
      </h2>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
        Junk Command is a veteran-owned junk hauler based in Port Huron
        {where}. After a haul, the most useful thing you can do for neighbors is
        leave a Google review. We never write fake testimonials.{" "}
        <a
          href={getGbpMapsHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-bright hover:text-white"
        >
          See our reviews on Google
        </a>
        .
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Button
          href={getGbpReviewHref()}
          target="_blank"
          rel="noopener noreferrer"
          showArrow
        >
          <Star className="size-4" aria-hidden />
          Leave us a Google review
        </Button>
        <Button
          href={getGbpMapsHref()}
          target="_blank"
          rel="noopener noreferrer"
          variant="secondary"
        >
          See our Google reviews
        </Button>
      </div>
    </div>
  );
}
