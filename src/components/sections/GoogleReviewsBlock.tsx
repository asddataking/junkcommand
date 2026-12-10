import { Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { getGbpMapsHref, getGbpReviewHref } from "@/lib/constants";

export function GoogleReviewsBlock() {
  return (
    <section
      id="reviews"
      aria-labelledby="google-reviews-heading"
      className="scroll-mt-24 border-t border-[rgba(0,135,255,0.15)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-bright">
          Google reviews
        </p>
        <h2
          id="google-reviews-heading"
          className="mt-3 font-display text-4xl tracking-[0.08em] text-white sm:text-5xl"
        >
          SEE OUR REVIEWS ON GOOGLE
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted">
          Junk Command is a veteran-owned junk removal crew based in Port Huron.
          We do not invent testimonials or star counts on this site.{" "}
          <a
            href={getGbpMapsHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-bright hover:text-white"
          >
            See our reviews on Google
          </a>
          , and if we hauled for you, a review there helps neighbors find a
          local crew instead of a distant franchise.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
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
    </section>
  );
}
