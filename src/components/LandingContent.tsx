import Image from "next/image";
import Link from "next/link";
import { RiverRoutesSection } from "@/components/RiverRoutesSection";
import { RoutePhoto } from "@/components/RoutePhoto";
import { IconChevron, IconMapPin, IconShield } from "@/components/icons";
import { btnNavPill } from "@/lib/guest-ui";
import { CONTACT, SHARED_TOUR_INTRO, whatsappHref } from "@/lib/types";
import type { CatalogTour } from "@/lib/tour-catalog";
import { isStripePublicConfigured } from "@/lib/stripe/env";
import { CHANGE_CANCEL_FAQ } from "@/lib/guest-legal";

export function LandingContent({
  catalogTours,
  inventoryLive,
}: {
  catalogTours: CatalogTour[];
  inventoryLive: boolean;
}) {
  const tours = catalogTours;
  const stripePay = isStripePublicConfigured();

  const hubs = Array.from(
    tours
      .reduce((map, tour) => {
        const name = tour.from === "Huay Xai" ? "Huay Xai Village" : tour.from;
        if (!map.has(name)) {
          map.set(name, { name, note: tour.meetingPoint, price: tour.price });
        }
        return map;
      }, new Map<string, { name: string; note: string; price: string }>())
      .values(),
  );

  const faqs = [
  {
    q: "What should I bring on the river journey?",
    a: "Light luggage, sun protection, passport for border checks, and cash for stops en route. Chiang Mai boats include the first night in Huay Xai; every boat route stops overnight in Pakbeng, which you arrange yourself. The Laos visa on arrival is about 40 USD and is paid by you.",
  },
  {
    q: "Are dates flexible?",
    a: inventoryLive
      ? "Available departure dates are shown when you book each route. Seats are limited — choose an open date in the booking flow."
      : "Open dates could not be loaded right now. WhatsApp or email us to confirm a departure.",
  },
  {
    q: "Is payment secure?",
    a: stripePay
      ? "Yes. Stripe Checkout takes cards and Thai PromptPay. We never store your card details. Apple Pay can appear on supported devices."
      : "Online payment will be processed securely via Stripe once connected. Until then, contact us to reserve.",
  },
  {
    q: "Can I change or cancel?",
    a: CHANGE_CANCEL_FAQ,
  },
  {
    q: "Where do I meet the boat?",
    a: "Chiang Mai and Chiang Rai routes leave from your hotel. The Chiang Khong luxury boat is picked up in Chiang Khong. Boats finish in Luang Prabang. Train K11 also runs to Vang Vieng and Vientiane.",
  },
];

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--river-blue)]/12 bg-[var(--chart-paper)]/92 pt-[env(safe-area-inset-top)] backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href="/" className="flex min-h-11 items-center gap-3">
            <Image
              src="/logo.jpeg"
              alt="Mekong Transfer"
              width={44}
              height={44}
              className="h-11 w-11 rounded-full ring-2 ring-[var(--marker-yellow)]"
              priority
            />
            <span className="max-w-[9rem] truncate text-xs font-semibold tracking-tight text-[var(--ink)] sm:max-w-none sm:text-sm">
              Mekong Transfer
            </span>
          </Link>
          <a href="#tours" className={btnNavPill}>
            See routes
          </a>
        </div>
      </header>

      <main id="main">
      <section className="relative isolate overflow-hidden bg-[var(--river-navy)] text-white sm:min-h-[42rem]">
        <div className="absolute inset-0">
          <RoutePhoto
            src="/photos/hero.png"
            alt="Mekong Transfer slow boat crossing the river at sunset"
            className="h-full w-full"
            sizes="100vw"
            priority
            objectPosition="62% 72%"
          />
          <div
            className="absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_srgb,var(--river-navy)_86%,transparent),color-mix(in_srgb,var(--river-navy)_42%,transparent)_62%,transparent)] sm:bg-[linear-gradient(105deg,color-mix(in_srgb,var(--river-navy)_94%,transparent)_0%,color-mix(in_srgb,var(--river-navy)_80%,transparent)_34%,color-mix(in_srgb,var(--river-navy)_24%,transparent)_56%,transparent_74%)]"
            aria-hidden
          />
        </div>
        <svg
          className="absolute bottom-0 left-0 w-full text-[var(--chart-paper)]"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path
            fill="currentColor"
            d="M0,80 C240,20 480,100 720,60 C960,20 1200,90 1440,40 L1440,120 L0,120 Z"
          />
        </svg>
        <div className="relative mx-auto max-w-6xl px-4 pb-7 pt-4 sm:flex sm:min-h-[42rem] sm:items-center sm:px-6 sm:pb-28 sm:pt-16">
          <div className="max-w-xl">
            <h1 className="font-[family-name:var(--font-chart)] text-[1.75rem] leading-[1.05] tracking-[-0.03em] text-balance sm:text-[clamp(2.35rem,6vw,3.25rem)]">
              Cruise the Mighty Mekong
            </h1>
            <p className="mt-4 hidden max-w-xl text-base leading-relaxed text-white/88 sm:block sm:text-lg">
              {SHARED_TOUR_INTRO}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 sm:mt-6">
              <a
                href="#tours"
                className="pressable inline-flex min-h-10 items-center gap-2 rounded-full bg-[var(--marker-yellow)] px-4 py-2.5 text-sm font-semibold text-[var(--ink)] shadow-[0_8px_20px_-8px_rgba(242,201,76,0.8)] transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:min-h-11 sm:px-5 sm:py-3"
              >
                Choose a route
                <IconChevron className="h-4 w-4" />
              </a>
              <div className="hidden items-center gap-2 rounded-full border border-white/20 bg-[var(--river-navy)]/45 px-4 py-2 text-xs font-medium text-white/92 sm:inline-flex">
                <IconShield className="h-4 w-4 text-[var(--marker-yellow)]" />
                TAT Licence ID 21/01279
              </div>
            </div>
          </div>
        </div>
      </section>

      <RiverRoutesSection tours={tours} inventoryLive={inventoryLive} />

      <section className="border-b border-[var(--river-blue)]/10 bg-[var(--chart-paper)] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-[family-name:var(--font-chart)] text-3xl tracking-[-0.02em] text-[var(--ink)]">
            How booking works
          </h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Select route", "Luxury or local boat from Chiang Mai or Chiang Rai, luxury boat from Chiang Khong, or Train K11."],
              [
                "Choose date",
                inventoryLive
                  ? "Pick an open departure from the live calendar."
                  : "WhatsApp us to confirm a departure — open dates are not listed right now.",
              ],
              ["Enter details", "Passport details for every passenger, plus confirmation email."],
              ["Pay online", stripePay ? "Cards and PromptPay via Stripe. Apple Pay can appear on supported devices." : "Placeholder checkout until Stripe is connected."],
            ].map(([title, body]) => (
              <li key={title} className="rounded-2xl border border-[var(--river-blue)]/15 bg-white p-5">
                <h3 className="font-semibold text-[var(--ink)]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-[var(--river-blue)]/10 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-[family-name:var(--font-chart)] text-3xl tracking-[-0.02em] text-[var(--ink)]">
            Meeting points
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)]">
            Departure hubs for each route — journeys finish in Luang Prabang, Vang Vieng, or
            Vientiane. Hotel pickup is included on every route.
          </p>
          <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.4fr)] lg:items-stretch">
            <RoutePhoto
              src="/photos/van.jpg"
              alt="Air-conditioned van used for hotel transfers to the pier"
              className="aspect-[16/10] rounded-2xl lg:h-full lg:min-h-[14rem] lg:aspect-auto"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
            <ul className="grid gap-3 sm:grid-cols-2">
            {hubs.map((hub) => (
              <li
                key={hub.name}
                className="flex items-start gap-3 rounded-2xl bg-[var(--chart-paper)] p-4"
              >
                <IconMapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--marker-yellow)]" />
                <div>
                  <p className="font-semibold text-[var(--ink)]">{hub.name}</p>
                  <p className="text-sm text-[var(--ink-muted)]">{hub.note}</p>
                  <p className="mt-1 text-sm font-medium text-[var(--river-blue)]">{hub.price}</p>
                </div>
              </li>
            ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--river-blue)]/10 bg-[var(--chart-paper)] py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="font-[family-name:var(--font-chart)] text-3xl tracking-[-0.02em] text-[var(--ink)]">
            Questions
          </h2>
          <div className="mt-8 space-y-3">
            {faqs.map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl border border-[var(--river-blue)]/15 bg-white px-5 py-4"
              >
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-lg py-2 font-medium text-[var(--ink)] marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--river-blue)] [&::-webkit-details-marker]:hidden">
                  <span>{item.q}</span>
                  <IconChevron className="h-4 w-4 shrink-0 text-[var(--river-blue)] transition group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      </main>

      <footer className="bg-[var(--river-navy)] py-10 pb-[max(2.5rem,env(safe-area-inset-bottom))] text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
          <div>
            <p className="text-lg font-semibold">Mekong Transfer</p>
            <p className="mt-1 text-sm text-white/75">The Best Travel Agency</p>
            <p className="mt-3 text-sm text-white/70">TAT Licence ID {CONTACT.licence}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-white/90">Mobile &amp; WhatsApp</p>
            <ul className="mt-2 space-y-1 text-sm text-white/75">
              {CONTACT.phones.map((phone, index) => (
                <li key={phone}>
                  <a
                    href={index === 0 ? whatsappHref() : `tel:${phone.replace(/[^\d+]/g, "")}`}
                    className="inline-flex min-h-11 items-center hover:text-[var(--marker-yellow)]"
                  >
                    {phone}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm font-semibold text-white/90">Email</p>
            <a
              href={`mailto:${CONTACT.email}`}
              className="mt-1 inline-flex min-h-11 items-center text-sm text-white/75 hover:text-[var(--marker-yellow)]"
            >
              {CONTACT.email}
            </a>
            <nav className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-white/75" aria-label="Legal">
              <Link href="/booking-terms" className="inline-flex min-h-11 items-center hover:text-[var(--marker-yellow)]">
                Booking terms
              </Link>
              <Link href="/privacy" className="inline-flex min-h-11 items-center hover:text-[var(--marker-yellow)]">
                Privacy
              </Link>
            </nav>
          </div>
          <p className="text-sm leading-relaxed text-white/65 sm:col-span-2 lg:col-span-1">
            Experience the Real Laos — slow boat, van, and train routes from Chiang Mai,
            Chiang Rai, and Chiang Khong to Luang Prabang, Vang Vieng, and Vientiane.
          </p>
        </div>
      </footer>
    </>
  );
}
