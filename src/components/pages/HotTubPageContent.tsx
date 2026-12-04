import Link from "next/link";
import { Check } from "lucide-react";
import type { Service } from "@/data/services";
import { getRelatedServices } from "@/data/services";
import { pagesInGroup } from "@/data/indexing";
import {
  HOT_TUB_ANCHOR_AREAS,
  HOT_TUB_INCLUDED,
  HOT_TUB_NOT_INCLUDED,
  HOT_TUB_PREP,
  HOT_TUB_PHOTOS,
  HOT_TUB_PATH,
} from "@/data/hot-tub-page";
import { BRAND } from "@/lib/constants";
import { ServiceHero } from "@/components/shared/ServiceHero";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { SidebarCta } from "@/components/shared/SidebarCta";
import { ServiceLinkCard } from "@/components/shared/ServiceLinkCard";
import { MediaImage } from "@/components/ui/MediaImage";
import { FreeEstimateButton } from "@/components/forms/FreeEstimateButton";
import { PhoneLink } from "@/components/forms/PhoneLink";

const AREA_PAGES = pagesInGroup("areas");

const H2 =
  "font-display text-3xl tracking-[0.06em] text-white sm:text-4xl scroll-mt-28";
const PHONE_BTN =
  "inline-flex items-center justify-center gap-2 rounded-[2px] border border-[rgba(0,135,255,0.55)] px-5 py-3 text-sm font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:border-bright hover:bg-[rgba(7,135,255,0.08)]";

export function HotTubPageContent({ service }: { service: Service }) {
  const related = getRelatedServices(service);

  return (
    <>
      <ServiceHero
        eyebrow={service.eyebrow}
        h1={service.h1}
        intro={service.intro}
        image={service.image}
        imageAlt={service.imageAlt}
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: service.title, href: HOT_TUB_PATH },
        ]}
      />

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_320px] lg:px-8">
          <div className="min-w-0 space-y-14">
            <div>
              <h2 className={H2}>HOT TUB REMOVAL, START TO FINISH</h2>
              <p className="mt-4 leading-relaxed text-muted">
                {service.description}
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {service.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex gap-3 rounded-[2px] border border-[rgba(0,135,255,0.25)] bg-card px-4 py-3 text-sm text-foreground"
                  >
                    <Check className="mt-0.5 size-4 shrink-0 text-bright" aria-hidden />
                    {benefit}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <FreeEstimateButton ctaPosition="hot_tub_intro" pageType="service_page">
                  Get a Free Estimate
                </FreeEstimateButton>
                <PhoneLink
                  ctaPosition="hot_tub_intro_phone"
                  pageType="service_page"
                  className={PHONE_BTN}
                >
                  Call {BRAND.phone}
                </PhoneLink>
              </div>
            </div>

            <div id="photos" className="scroll-mt-28">
              <h2 className={H2}>REAL JOB PHOTOS: BEFORE TO HAUL</h2>
              <p className="mt-4 leading-relaxed text-muted">
                Four stages of a typical hot tub removal. The photos show the
                tub in place, the teardown, the cleared area, and the load
                ready to leave.
              </p>
              <ol className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
                {HOT_TUB_PHOTOS.map((photo) => (
                  <li key={photo.src}>
                    <figure className="overflow-hidden rounded-[2px] border border-[rgba(0,135,255,0.3)] bg-card">
                      <div className="relative aspect-[3/4]">
                        <MediaImage
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          sizes="(max-width: 1024px) 50vw, 200px"
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="border-t border-[rgba(0,135,255,0.2)] px-3 py-3">
                        <span className="font-display text-xl text-bright">
                          {photo.step}
                        </span>{" "}
                        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-white">
                          {photo.label}
                        </span>
                        <span className="mt-1 block text-xs text-muted">
                          {photo.caption}
                        </span>
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ol>
            </div>

            <div id="process" className="scroll-mt-28">
              <h2 className={H2}>HOW A CALL TURNS INTO A JOB</h2>
              <ol className="mt-6 grid gap-4 sm:grid-cols-2">
                {service.process.map((step, index) => (
                  <li
                    key={step.title}
                    className="rounded-[2px] border border-[rgba(0,135,255,0.3)] bg-card p-5"
                  >
                    <span className="font-display text-3xl text-bright">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-2 font-heading text-lg text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {step.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <CtaBanner
              title="NEED A HOT TUB GONE?"
              description="Call, text photos of the tub and the path out, or request a free estimate."
              className="border-x border-[rgba(0,135,255,0.25)]"
              ctaPosition="hot_tub_mid"
              pageType="service_page"
            />

            <div id="included" className="scroll-mt-28">
              <h2 className={H2}>WHAT&apos;S INCLUDED</h2>
              <p className="mt-4 leading-relaxed text-muted">{HOT_TUB_PREP}</p>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {HOT_TUB_INCLUDED.map((item) => (
                  <li
                    key={item.title}
                    className="rounded-[2px] border border-[rgba(0,135,255,0.3)] bg-card p-5"
                  >
                    <h3 className="flex items-center gap-2 font-heading text-lg text-white">
                      <Check className="size-4 shrink-0 text-bright" aria-hidden />
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {HOT_TUB_NOT_INCLUDED}
              </p>
              <h3 className="mt-8 font-heading text-lg text-white">
                What we take
              </h3>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {service.whatWeTake.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-muted"
                  >
                    <span className="size-1.5 rounded-full bg-bright" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted">
                Full item list:{" "}
                <Link href="/what-we-take" className="text-bright hover:text-white">
                  what we take
                </Link>
                .
              </p>
            </div>

            <div id="pricing" className="scroll-mt-28">
              <h2 className={H2}>HOW PRICING WORKS</h2>
              <p className="mt-4 leading-relaxed text-muted">
                A hot tub is quoted from photos, not from a flat menu price.
                Size, cutting, and access (decks, gates, stairs, and fences)
                change the number. You approve the price before we cut or load
                anything.
              </p>
            </div>

            <div id="areas" className="scroll-mt-28">
              <h2 className={H2}>WHERE WE REMOVE HOT TUBS</h2>
              <p className="mt-4 leading-relaxed text-muted">
                Junk Command is based in Port Huron and removes hot tubs across
                St. Clair County, Macomb County, Lapeer County, Genesee County,
                and the Lake Huron shore in Sanilac County. Pick your town for
                its page.
              </p>
              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {AREA_PAGES.map((city) => (
                  <li key={city.path}>
                    <Link
                      href={city.path}
                      className="flex items-center rounded-[2px] border border-[rgba(0,135,255,0.25)] bg-card px-4 py-3 text-sm text-white transition-colors hover:border-bright hover:text-bright"
                    >
                      Junk removal in {city.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-10 space-y-6">
                {HOT_TUB_ANCHOR_AREAS.map((area) => (
                  <section
                    key={area.id}
                    id={area.id}
                    className="scroll-mt-28 rounded-[2px] border border-[rgba(0,135,255,0.3)] bg-card p-5"
                  >
                    <h3 className="font-heading text-xl text-white">
                      Hot tub removal in {area.name}, MI
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      Junk Command takes hot tubs apart and hauls them away from{" "}
                      {area.detail}. Call or text photos of the tub, the gate, and the path
                      out and we will plan the visit around your yard.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold uppercase tracking-[0.08em]">
                      {area.jcPath ? (
                        <Link href={area.jcPath} className="text-bright hover:text-white">
                          Junk removal in {area.name} →
                        </Link>
                      ) : null}
                      <PhoneLink
                        ctaPosition={`hot_tub_${area.id}_phone`}
                        pageType="service_page"
                        className="text-bright hover:text-white"
                      >
                        Call {BRAND.phone}
                      </PhoneLink>
                    </div>
                  </section>
                ))}
              </div>
            </div>

            <div id="faq" className="scroll-mt-28">
              <h2 className={H2}>HOT TUB REMOVAL FAQS</h2>
              <div className="mt-6">
                <FaqAccordion items={service.faqs} idPrefix={service.slug} />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <SidebarCta
              title="Hot Tub Quote"
              description="Send photos for a fast, accurate estimate, or call now."
              pageType="service_page"
            />
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="border-t border-[rgba(0,135,255,0.2)] bg-[#080B0F] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl tracking-[0.06em] text-white sm:text-4xl">
              RELATED SERVICES
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ServiceLinkCard key={item.slug} service={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBanner
        title="BOOK YOUR HOT TUB REMOVAL"
        ctaPosition="hot_tub_bottom"
        pageType="service_page"
      />
    </>
  );
}
