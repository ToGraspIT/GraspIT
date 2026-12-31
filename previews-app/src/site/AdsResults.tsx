import { useRef, useState } from "react"
import { ArrowRight, Bot, Megaphone, MessageCircle, Phone, Play } from "lucide-react"

import { botPage } from "./BotOffer"

const wrap = "mx-auto max-w-[1280px] px-5 md:px-8"
export const adsPage = "/paslaugos/facebook-reklamos/"

// Real figures from Ads Manager, Viltauta, 1–29 December 2026 (all three ads of one campaign, read on 29 December).
// The price per 1 000 people is spend divided by people reached. Never round in our favour or add estimated results here.
const ads = [
  { src: "/ads/meta-1", name: "Tikra žaliuzė", people: "7 935", spent: "€31,97", per: 4.03, note: "Pigiausia iš trijų. Ją rodėme toliau." },
  { src: "/ads/meta-3", name: "Kalėdinė", people: "3 587", spent: "€25,95", per: 7.23, note: "Graži, bet brangesnė." },
  { src: "/ads/meta-2", name: "DI sukurtas kambarys", people: "3 853", spent: "€36,35", per: 9.43, note: "Brangiausia iš trijų. Ją išjungėme." },
]
// "From" price per 1 000 impressions (not people), from all Viltauta ads in the account (Ads Manager, whole period, read on
// 31 December 2026). Cheapest: €7,43 for 15 787 impressions (awareness video, August 2025) = €0,47, shown as "from €0,50".
// Dearest: €36,35 for 5 745 (AI room, December 2026) = €6,33. Change these only with new real figures.
const perThousandViews = { from: "€0,50", cheapest: "€0,47", dearest: "€6,33" }
const euro = (value: number) => `€${value.toFixed(2).replace(".", ",")}`

// Three real ads side by side: press one to play it and see what it cost.
export function AdsResults({ home = false }: { home?: boolean }) {
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(false)
  const videos = useRef<(HTMLVideoElement | null)[]>([])
  const item = ads[active]
  function choose(index: number) {
    const video = videos.current[index]
    videos.current.forEach((other, i) => { if (i !== index) other?.pause() })
    setActive(index)
    if (index === active && playing) { video?.pause(); setPlaying(false); return }
    setPlaying(true)
    video?.play().catch(() => setPlaying(false))
  }
  return <section className="py-14 md:py-20" aria-labelledby="ads-heading"><div className={wrap}>
    <h2 id="ads-heading" className="max-w-[20ch] text-3xl leading-tight font-bold tracking-tight md:text-5xl">1 000 parodymų – nuo {perThousandViews.from}.</h2>
    <p className="mt-5 max-w-[62ch] text-lg leading-relaxed">Kiekviena reklama kitokia, todėl tai ne garantija. Pigiausios Viltautos reklamos 1 000 parodymų kainavo {perThousandViews.cheapest}, brangiausios – {perThousandViews.dearest}. Tas pats žmogus reklamą gali pamatyti kelis kartus.</p>
    <p className="mt-8 text-xl font-semibold">Trys gruodžio reklamos, skirtos žinutėms gauti</p>
    <div className="mt-5 grid items-center gap-10 md:mt-6 lg:grid-cols-2 lg:gap-16">
      <div role="group" aria-label="Pasirinkite reklamą" className="grid grid-cols-3 items-center gap-2 sm:gap-4">{ads.map((ad, index) => <button key={ad.src} type="button" aria-pressed={active === index} aria-controls="ads-numbers" aria-label={`${ad.name}: ${active === index && playing ? "sustabdyti" : "paleisti"} reklamą`} onClick={() => choose(index)} className="ad-poster">
        <video ref={element => { videos.current[index] = element }} src={`${ad.src}.mp4`} poster={`${ad.src}.jpg`} muted loop playsInline preload="none" width={540} height={960} />
        {!(active === index && playing) && <span aria-hidden="true"><Play className="size-5 fill-current" /></span>}
      </button>)}</div>
      <div id="ads-numbers">
        <div aria-live="polite" aria-atomic="true">
          <p className="text-xl font-semibold">{item.name}</p>
          <p className="mt-2 text-[clamp(4.5rem,10vw,8rem)] leading-none font-bold tracking-[-.055em] tabular-nums">{item.people}</p>
          <p className="mt-2 text-lg">žmonių pamatė už {item.spent}. {item.note}</p>
        </div>
        <p className="mt-8 font-bold">Kiek kainavo pasiekti 1 000 žmonių</p>
        <ul className="mt-3 grid gap-2">{ads.map((ad, index) => <li key={ad.src} className="grid grid-cols-[minmax(0,1fr)_4rem] items-center gap-3"><span className={`ad-bar ${active === index ? "ad-bar-on" : ""}`} style={{ "--w": `${(ad.per / 9.43) * 100}%` } as React.CSSProperties}><span>{ad.name}</span></span><span className="text-right font-bold tabular-nums">{euro(ad.per)}</span></li>)}</ul>
      </div>
    </div>
    <div className="mt-10 flex flex-wrap items-center justify-between gap-x-10 gap-y-4 border-t border-foreground/30 pt-6">
      <p className="max-w-[62ch] leading-relaxed"><strong>Iš viso: €94,27 ir bent 17 pokalbių „Messenger“.</strong> Viltauta, žaliuzės, 2026 m. gruodžio 1–29 d. Jūsų versle skaičiai bus kitokie.</p>
      {home && <a href={adsPage} className="inline-flex min-h-12 items-center gap-3 border-b border-current font-semibold">Noriu tokių reklamų<ArrowRight className="size-4" aria-hidden="true" /></a>}
    </div>
  </div></section>
}

const steps = [[Megaphone, "Žmogus pamato reklamą"], [MessageCircle, "Parašo žinutę"], [Bot, "Botas atsako ir paima numerį"], [Phone, "Jūs paskambinate"]] as const

// The ads and the bot sold together.
export function AdsAndBot({ from }: { from: "ads" | "bot" }) {
  return <section className="bg-foreground py-14 text-white md:py-20" aria-labelledby="ads-bot-heading"><div className={wrap}>
    <h2 id="ads-bot-heading" className="max-w-[20ch] text-3xl leading-tight font-bold tracking-tight md:text-5xl">Reklama atveda. Botas atsako.</h2>
    <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{steps.map(([Icon, text]) => <li key={text} className="flex items-center gap-4 border-t border-white/40 pt-5 lg:block"><Icon className="size-9 shrink-0 text-[#bfe8d8]" aria-hidden="true" /><p className="text-xl leading-snug font-semibold lg:mt-5">{text}</p></li>)}</ol>
    <a href={from === "ads" ? botPage : adsPage} className="mt-10 inline-flex min-h-12 items-center gap-3 border-b border-current font-semibold">{from === "ads" ? "Pridėti pokalbių botą" : "Pridėti reklamas"}<ArrowRight className="size-4" aria-hidden="true" /></a>
  </div></section>
}
