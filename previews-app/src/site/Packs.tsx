import { useState } from "react"
import { ArrowRight, Plus } from "lucide-react"

import { packs, packTotals, prices, regularNote } from "./pricing"

const wrap = "mx-auto max-w-[1280px] px-5 md:px-8"
const needs: Record<string, string> = { website: "Svetainė", chatbot: "AI pokalbių botas", ads: "Facebook ir Instagram reklama" }

// Three packs. The struck price is the sum of the regular prices of the same services (see pricing.ts).
export function Packs() {
  const [active, setActive] = useState(0)
  const pack = packs[active]
  const total = packTotals(pack)
  const main = pack.items.some(item => item.id === "chatbot") ? "chatbot" : pack.items[0].id
  const href = `/kontaktai/?${new URLSearchParams({ paslauga: needs[main], need: main === "ads" ? "meta" : main, paketas: `${pack.name} (${total.price})` })}`
  return <section id="paketai" className="py-14 md:py-20" aria-labelledby="packs-heading"><div className={wrap}>
    <h2 id="packs-heading" className="max-w-[18ch] text-3xl leading-tight font-bold tracking-tight md:text-5xl">Kartu pigiau.</h2>
    <div className="mt-9 grid gap-8 md:mt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-14">
      <div role="group" aria-label="Pasirinkite paketą" className="self-center border-b border-foreground/30">{packs.map((item, index) => <button key={item.name} type="button" aria-pressed={active === index} aria-controls="pack-total" onClick={() => setActive(index)} className="pack-row"><span className="text-xl leading-snug font-bold md:text-2xl">{item.name}</span><span className="pack-off">−{packTotals(item).percent} %</span></button>)}</div>
      <div id="pack-total" aria-live="polite" aria-atomic="true" className="rounded-[14px] bg-foreground p-6 text-white md:p-10">
        <ul>{pack.items.map((item, index) => <li key={item.id} className="flex items-baseline justify-between gap-5 border-b border-white/30 py-3.5 text-lg"><span className="flex items-baseline gap-3">{index > 0 && <Plus className="size-4 shrink-0 self-center" aria-hidden="true" />}<span className="font-semibold">{item.label}{item.id === "chatbot" && regularNote && <small className="block text-sm font-normal text-white/85">kaina {regularNote}</small>}</span></span><span className="tabular-nums">{item.regular}</span></li>)}</ul>
        <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-lg"><s className="price-was text-5xl md:text-6xl">{total.before}</s><span>atskirai {regularNote}</span></p>
        <p className="mt-2 text-[clamp(5rem,12vw,8.5rem)] leading-[.85] font-bold tracking-[-.06em]">{total.price}</p>
        <p className="mt-5 inline-block rounded bg-[var(--raise)] px-4 py-2 text-2xl font-bold text-foreground">Sutaupote {total.saving}</p>
        <a href={href} style={{ color: "var(--foreground)" }} className="mt-7 flex min-h-14 items-center justify-center gap-3 rounded-md bg-white px-6 font-semibold">Noriu šio paketo<ArrowRight className="size-4" aria-hidden="true" /></a>
        <p className="mt-4 text-sm leading-relaxed text-white/85">{pack.items.some(item => item.id === "chatbot") && `Boto priežiūra – ${prices.chatbotMonthly} per mėnesį. `}{pack.items.some(item => item.id === "ads") && "Reklamos biudžetą mokate „Meta“. "}Kaina už pradines apimtis.</p>
      </div>
    </div>
  </div></section>
}
