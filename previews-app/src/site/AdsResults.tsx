import { useRef, useState } from "react"
import { ArrowRight, Bot, Megaphone, MessageCircle, Phone, Play } from "lucide-react"

import { botPage } from "./BotOffer"

const wrap = "mx-auto max-w-[1280px] px-5 md:px-8"
export const adsPage = "/paslaugos/facebook-reklamos/"

// One combined figure, no prices or dates (Nojus, 31 December 2026). Views of Viltauta's Facebook page, ads and posts together:
// 66 800 in the 30 days to 17 December 2026 and about 82 000 in the 30 days before. These are views, not people.
export const totalViews = "100 000+"
const ads = [
  { src: "/ads/meta-1", name: "Tikra žaliuzė", note: "Žaliuzė kyla, ir iškart matyti, kaip ji veikia." },
  { src: "/ads/meta-3", name: "Kalėdinė", note: "Šventinė svetainė su medinėmis žaliuzėmis." },
  { src: "/ads/meta-2", name: "DI sukurtas kambarys", note: "Kambarį sukūrė DI, šviesa krinta pro lameles." },
]

// Three real ads side by side: press one to play it.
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
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div>
        <h2 id="ads-heading"><span className="block text-[clamp(4.25rem,10vw,8.5rem)] leading-[.95] font-bold tracking-[-.055em] whitespace-nowrap tabular-nums">{totalViews}</span><span className="mt-3 block text-3xl leading-tight font-bold tracking-tight md:text-5xl">peržiūrų</span></h2>
        <p className="mt-5 max-w-[46ch] text-lg leading-relaxed">Tiek kartų žmonės matė žaliuzių įmonės „Viltauta“ reklamas ir įrašus „Facebook“.</p>
        <div className="mt-8 min-h-24 border-t border-foreground/30 pt-5" id="ads-about" aria-live="polite" aria-atomic="true">
          <p className="text-xl font-semibold">{item.name}</p>
          <p className="mt-1 text-lg">{item.note}</p>
        </div>
        {home && <a href={adsPage} className="mt-6 inline-flex min-h-12 items-center gap-3 border-b border-current font-semibold">Noriu tokių reklamų<ArrowRight className="size-4" aria-hidden="true" /></a>}
      </div>
      <div role="group" aria-label="Pasirinkite reklamą" className="grid grid-cols-3 items-center gap-2 sm:gap-4">{ads.map((ad, index) => <button key={ad.src} type="button" aria-pressed={active === index} aria-controls="ads-about" aria-label={`${ad.name}: ${active === index && playing ? "sustabdyti" : "paleisti"} reklamą`} onClick={() => choose(index)} className="ad-poster">
        <video ref={element => { videos.current[index] = element }} src={`${ad.src}.mp4`} poster={`${ad.src}.jpg`} muted loop playsInline preload="none" width={540} height={960} />
        {!(active === index && playing) && <span aria-hidden="true"><Play className="size-5 fill-current" /></span>}
      </button>)}</div>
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
