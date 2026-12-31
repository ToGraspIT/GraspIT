import { ArrowRight } from "lucide-react"

import { botOffer, packs, packTotals, prices, regularNote } from "./pricing"

const wrap = "mx-auto max-w-[1280px] px-5 md:px-8"
const ask = (values: Record<string, string>) => `/kontaktai/?${new URLSearchParams(values)}`
const sitePack = packs[0]
const site = packTotals(sitePack)

// Our recommendation in each group. It is called a recommendation, not "most popular": we have no sales figures to prove that.
// Every saving is counted from the same price list (pricing.ts, serviceDetails.ts). `was` is struck only when it is a real price
// in that list, and `why` says what it is the price of.
const deals = {
  chatbot: { page: "/paslaugos/ai-asistentas/", group: "Botai", name: "Pokalbių botas", price: prices.chatbot, was: botOffer.active ? botOffer.nextPrice : "", from: false, save: botOffer.active ? `Sutaupote ${botOffer.saving}` : "", why: botOffer.active ? `Nuo ${botOffer.nextFrom} kainuos ${botOffer.nextPrice}. Priežiūra – ${prices.chatbotMonthly} per mėnesį.` : `Priežiūra – ${prices.chatbotMonthly} per mėnesį.`, image: "chatbot", href: ask({ paslauga: "AI pokalbių botas", need: "chatbot" }) },
  websites: { page: "/paslaugos/svetaines/", group: "Svetainės", name: sitePack.name, price: site.price, was: site.before, from: false, save: `Sutaupote ${site.saving}`, why: `Atskirai ${regularNote ? `${regularNote} ` : ""}kainuotų ${site.before}. Svetainė iki 4 puslapių, o botas atsako į žinutes.`, image: "website", href: ask({ paslauga: "Svetainė", need: "website", paketas: `${sitePack.name} (${site.price})` }) },
  ai: { page: "/paslaugos/ai-agentai/", group: "AI automatizacija", name: "3 procesai vienu kartu", price: "€1 100", was: "€1 200", from: true, save: "Sutaupote iki €100", why: "Po vieną kainuotų €1 200.", image: "ai", href: ask({ paslauga: "AI automatizacija", need: "automation", paketas: "Automatizavimo paketas (nuo €1 100)" }) },
  meta: { page: "/paslaugos/facebook-reklamos/", group: "Reklama", name: "20 reklamų", price: prices.ads, was: "", from: false, save: "€15 už reklamą", why: "Paleidimas ir pirmas mėnuo įskaičiuoti. Biudžetą mokate „Meta“.", image: "meta", href: ask({ paslauga: "Facebook ir Instagram reklama", need: "meta" }) },
} as const
export type DealKind = keyof typeof deals
const Save = ({ children }: { children: string }) => <span className="inline-block rounded bg-[var(--raise)] px-3.5 py-1.5 text-xl font-bold whitespace-nowrap text-foreground">{children}</span>

// On /paslaugos a deal opens that service's page, so people read what they get first; on the service page it leads to the enquiry.
function DealRow({ kind, enquire = false }: { kind: DealKind; enquire?: boolean }) {
  const deal = deals[kind]
  return <a href={enquire ? deal.href : deal.page} className="deal group">
    <img src={`/img/services/${deal.image}.webp`} alt="" width={160} height={160} loading="lazy" decoding="async" />
    <span className="block min-w-0">
      <span className="block font-semibold text-white/85">{deal.group}</span>
      <span className="mt-1 block text-2xl leading-tight font-bold tracking-tight md:text-3xl">{deal.name}</span>
      <span className="mt-2 block leading-snug">{deal.why}</span>
    </span>
    <span className="deal-price">
      {deal.was && <s className="price-was text-4xl md:text-5xl">{deal.was}</s>}
      <span className="block text-5xl leading-none font-bold tracking-[-.05em] whitespace-nowrap md:text-6xl">{deal.from && <small className="mr-2 text-lg font-semibold tracking-normal">nuo</small>}{deal.price}</span>
      {deal.save && <Save>{deal.save}</Save>}
    </span>
    <ArrowRight className="deal-arrow" aria-hidden="true" />
  </a>
}

export function BestDeals() {
  const bot = deals.chatbot
  return <section className="py-12 md:py-16" aria-labelledby="deals-heading"><div className={wrap}>
    <h2 id="deals-heading" className="text-3xl leading-tight font-bold tracking-tight md:text-5xl">Geriausi pasiūlymai.</h2>
    <div className="mt-7 grid gap-4 md:mt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
      <a href={bot.page} className="deal-main group">
        <span className="font-semibold">{bot.group}</span>
        <span className="mt-1 text-3xl leading-tight font-bold tracking-tight md:text-4xl">{bot.name}</span>
        <img src={`/img/services/${bot.image}.webp`} alt="" width={320} height={320} loading="lazy" decoding="async" />
        {bot.was && <s className="price-was mb-3 text-5xl md:text-6xl">{bot.was}</s>}
        <span className="text-[clamp(5rem,9vw,7.5rem)] leading-[.8] font-bold tracking-[-.07em]">{bot.price}</span>
        <span className="mt-5 text-lg leading-snug font-medium">{bot.save && <b className="mb-3 block w-fit rounded bg-foreground px-3.5 py-1.5 text-2xl text-white">{bot.save}</b>}{bot.why}</span>
        <span className="mt-6 inline-flex min-h-14 items-center justify-center gap-3 rounded-md bg-foreground px-6 font-semibold text-white">Kaip veikia botas<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
      </a>
      <div className="grid gap-4"><DealRow kind="websites" /><DealRow kind="ai" /><DealRow kind="meta" /></div>
    </div>
  </div></section>
}

// The same recommendation on that service's own page.
export function BestDeal({ kind }: { kind: DealKind }) {
  return <section className="py-10 md:py-14" aria-label="Geriausias pasiūlymas"><div className={wrap}>
    <h2 className="mb-5 text-2xl font-bold tracking-tight md:text-4xl">Geriausias pasiūlymas</h2>
    <DealRow kind={kind} enquire />
  </div></section>
}
