import Link from "next/link";
import { HOT_TUB_PATH } from "@/data/hot-tub-page";

/** Internal link from every city page to the hot tub removal page. */
export function HotTubCityCallout({ cityName }: { cityName: string }) {
  return (
    <div className="rounded-[2px] border border-[rgba(0,135,255,0.3)] bg-card p-5 sm:p-6">
      <h2 className="font-display text-2xl tracking-[0.06em] text-white sm:text-3xl">
        HOT TUB REMOVAL NEAR {cityName.toUpperCase()}
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        Need a hot tub taken apart and hauled away? Junk Command cuts it up, hauls
        it off, and clears the space. See real job photos, how the process works,
        and answers to common questions.
      </p>
      <Link
        href={HOT_TUB_PATH}
        className="mt-4 inline-flex text-sm font-semibold uppercase tracking-[0.08em] text-bright hover:text-white"
      >
        Hot tub removal →
      </Link>
    </div>
  );
}
