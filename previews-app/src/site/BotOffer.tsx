import { useState, useSyncExternalStore } from "react"
import { Activity, ArrowRight, BellRing, Bot, LayoutDashboard, LifeBuoy, MessageCircle, Pencil, Server } from "lucide-react"

import { botOffer, prices } from "./pricing"

const wrap = "mx-auto max-w-[1280px] px-5 md:px-8"
export const botPage = "/paslaugos/ai-asistentas/"
const askBot = `/kontaktai/?paslauga=${encodeURIComponent("AI pokalbių botas")}`

// Real days left until the last day of the offer. The prerendered page has no number, so an old build never shows a wrong one.
const noChange = () => () => {}
const daysLeft = () => Math.ceil((botOffer.ends - Date.now()) / 86_400_000)
function useDaysLeft() {
  const days = useSyncExternalStore(noChange, daysLeft, () => 0)
  return botOffer.active && days > 0 ? days : 0
}

// Slim line above the header on every page.
export function OfferBar() {
  const days = useDaysLeft()
  return <a href={botPage} className="flex min-h-11 items-center gap-2 py-2 font-semibold underline-offset-4 hover:underline">
    <Bot className="size-4 shrink-0" aria-hidden="true" />
    <span>Pokalbių botas {prices.chatbot}{botOffer.active && `, nuo ${botOffer.nextFrom} ${botOffer.nextPrice}`}</span>
    {days > 0 && <span className="rounded bg-[var(--raise)] px-2 py-0.5 text-xs font-bold whitespace-nowrap text-foreground max-sm:hidden">Liko {days} d.</span>}
    <ArrowRight className="size-3.5 shrink-0" aria-hidden="true" />
  </a>
}

const monthly = [
  [MessageCircle, "Boto atsakymai"],
  [LayoutDashboard, "Skydelis"],
  [Server, "Serveris"],
  [Activity, "Stebėjimas"],
  [Pencil, "Pakeitimai"],
  [LifeBuoy, "Pagalba"],
] as const

// The price as a ticket. It states only what is true: today's price, its last day and the price after that day (see pricing.ts).
export function BotPrice({ link = false }: { link?: boolean }) {
  const days = useDaysLeft()
  return <section className="bg-secondary py-14 md:py-20" aria-labelledby="bot-price-heading"><div className={wrap}>
    <h2 id="bot-price-heading" className="text-3xl leading-tight font-bold tracking-tight md:text-5xl">Botas už {prices.chatbot}.</h2>
    <div className="ticket mt-8 md:mt-10">
      <div className="ticket-main">
        <p className="flex flex-wrap items-center gap-3 font-bold"><span>Paruošimas, vieną kartą</span>{days > 0 && <span className="rounded bg-foreground px-3 py-1 text-sm text-white">Liko {days} d.</span>}</p>
        <div className="mt-6 flex flex-wrap items-end gap-x-8 gap-y-5">
          <p className="ticket-price">{prices.chatbot}</p>
          {botOffer.active && <div className="pb-1 md:pb-3">
            <p className="text-3xl leading-none font-bold tracking-tight md:text-4xl">{botOffer.nextPrice}</p>
            <p className="mt-2 font-medium">nuo {botOffer.nextFrom}</p>
          </div>}
        </div>
        {botOffer.active && <p className="mt-6 text-lg font-semibold">Pradėję iki {botOffer.until} sutaupote {botOffer.saving}.</p>}
        <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
          <a href={askBot} style={{ color: "#fff" }} className="cta-glow inline-flex min-h-14 items-center justify-center gap-3 rounded-md bg-foreground px-7 font-semibold max-sm:w-full">Noriu boto<ArrowRight className="size-4" aria-hidden="true" /></a>
          {link && <a href={botPage} className="inline-flex min-h-12 items-center font-semibold underline underline-offset-4">Plačiau apie botą</a>}
          <a href="/pokalbiu-boto-skydelis/" className="inline-flex min-h-12 items-center font-semibold underline underline-offset-4">Išbandyti skydelį</a>
        </div>
      </div>
      <div className="ticket-stub">
        <p className="font-bold">Kas mėnesį</p>
        <p className="mt-6 text-6xl leading-none font-bold tracking-[-.05em] md:text-7xl">{prices.chatbotMonthly}</p>
        <p className="mt-4 text-lg font-semibold">Viskas jau įskaičiuota:</p>
        <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">{monthly.map(([Icon, label]) => <li key={label} className="flex items-center gap-2.5"><Icon className="size-5 shrink-0 text-[var(--signal)]" aria-hidden="true" />{label}</li>)}</ul>
        <p className="mt-5 text-sm leading-relaxed text-muted-foreground">Atsakymų kiekį sutariame iš anksto, todėl suma nesikeičia.</p>
      </div>
    </div>
  </div></section>
}

// Banner between sections of other pages.
export function BotBanner() {
  return <section className="clock-late clock-band py-12 md:py-16" aria-labelledby="bot-banner-heading"><div className={`${wrap} grid items-center gap-8 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-14`}>
    <p className="clock-time text-[clamp(5rem,11vw,9rem)]" aria-hidden="true">21:47</p>
    <div>
      <h2 id="bot-banner-heading" className="max-w-[16ch] text-3xl leading-tight font-bold tracking-tight md:text-4xl">Klientas parašė. Botas jau atsakė.</h2>
      <a href={botPage} className="mt-4 inline-flex min-h-12 items-center gap-3 font-semibold underline underline-offset-4">Pamatyti, kaip veikia<ArrowRight className="size-4" aria-hidden="true" /></a>
    </div>
    <p className="w-fit rounded-md bg-[var(--raise)] px-6 py-5 text-foreground"><span className="block text-5xl leading-none font-bold tracking-tight">{prices.chatbot}</span>{botOffer.active && <span className="mt-2 block font-medium">nuo {botOffer.nextFrom} {botOffer.nextPrice}</span>}</p>
  </div></section>
}

type Line = { from: "client" | "bot" | "owner"; text: string }
const situations: { time: string; tone: string; label: string; title: string; chat: Line[]; notice?: string }[] = [
  {
    time: "21:47", tone: "night", label: "Klausia kainos", title: "Jūs vakarieniaujate. Klientas jau žino kainą.",
    chat: [{ from: "client", text: "Sveiki, kiek kainuoja išvalyti sofą?" }, { from: "bot", text: "Sveiki! Trivietės sofos valymas kainuoja nuo 60 €. Kuriame mieste esate?" }, { from: "client", text: "Klaipėdoje" }, { from: "bot", text: "Į Klaipėdą atvykstame. Palikite telefono numerį, ir meistras paskambins suderinti laiko." }],
  },
  {
    time: "21:49", tone: "night", label: "Palieka numerį", title: "Numeris jau jūsų telefone.",
    chat: [{ from: "client", text: "Mano numeris +370 600 00000, geriausia po 17 val." }, { from: "bot", text: "Ačiū, perdaviau. Meistras paskambins po 17 val." }],
    notice: "Paskambinti: +370 600 00000. Klaipėda, trivietė sofa, po 17 val.",
  },
  {
    time: "23:12", tone: "late", label: "Klausia keisto dalyko", title: "Ko nežino, to neišgalvoja.",
    chat: [{ from: "client", text: "Ar valote ir odinius jachtos baldus?" }, { from: "bot", text: "Tikslaus atsakymo neturiu, todėl nespėliosiu. Perdaviau klausimą meistrui. Kokiu numeriu jums paskambinti?" }],
    notice: "Naujas klausimas: ar valote odinius jachtos baldus? Klientas laukia atsakymo.",
  },
  {
    time: "07:35", tone: "dawn", label: "Skundžiasi", title: "Skundą iškart gaunate jūs.",
    chat: [{ from: "client", text: "Vakar valėte, o dėmė liko. Esu nepatenkinta." }, { from: "bot", text: "Suprantu, nemalonu. Perdaviau vadovui, kad su jumis susisiektų." }],
    notice: "Skundas: po vakarykščio valymo liko dėmė. Reikia jūsų atsakymo.",
  },
  {
    time: "10:05", tone: "day", label: "Parašote jūs patys", title: "Rašote jūs, botas nutyla.",
    chat: [{ from: "client", text: "Ar galėtumėte atvykti anksčiau?" }, { from: "owner", text: "Sveiki, čia Tomas. Galiu ketvirtadienį 10 val., tinka?" }, { from: "client", text: "Puikiai, ačiū!" }],
  },
]
const names = { client: "Klientas", bot: "Botas", owner: "Jūs" }

// One evening and morning with the bot. Pick a time: the clock, the light, the chat and the owner's notice change together.
export function BotShowcase({ home = false }: { home?: boolean }) {
  const [active, setActive] = useState(0)
  const item = situations[active]
  return <section className={`clock-band clock-${item.tone} py-14 md:py-20`} aria-labelledby="bot-demo-heading"><div className={wrap}>
    <h2 id="bot-demo-heading" className="max-w-[18ch] text-3xl leading-tight font-bold tracking-tight md:text-5xl">Jūs ilsitės. Botas atsako.</h2>
    <div role="group" aria-label="Pasirinkite laiką" className="clock-line mt-9 md:mt-12">{situations.map((s, index) => <button key={s.time} type="button" aria-pressed={active === index} aria-controls="bot-demo" onClick={() => setActive(index)} className="clock-stop"><i aria-hidden="true" /><b>{s.time}</b><span>{s.label}</span></button>)}</div>
    <div id="bot-demo" aria-live="polite" aria-atomic="true" className="mt-8 grid gap-8 md:mt-12 lg:grid-cols-2 lg:gap-16">
      <div>
        <p className="clock-time text-[clamp(6.5rem,17vw,14rem)]">{item.time}</p>
        <p className="mt-4 max-w-[22ch] text-2xl leading-snug font-semibold md:text-3xl lg:min-h-[2.8em]">{item.title}</p>
      </div>
      <div className="flex flex-col lg:min-h-[21rem]">
        <ul key={active} className="flex flex-col gap-3">{item.chat.map((line, index) => <li key={line.text} style={{ "--d": `${index * 260}ms` } as React.CSSProperties} className={`bot-line clock-${line.from} max-w-[85%] rounded-2xl px-4 py-3 leading-relaxed md:text-lg`}><span className="sr-only">{names[line.from]}: </span>{line.text}</li>)}</ul>
        {item.notice && <div key={`n${active}`} style={{ "--d": `${item.chat.length * 260}ms` } as React.CSSProperties} className="bot-line mt-6 flex gap-4 rounded-md bg-[var(--raise)] p-5 text-foreground">
          <BellRing className="mt-0.5 size-6 shrink-0" aria-hidden="true" /><p><span className="block font-bold">Žinutė jums</span><span className="mt-1 block leading-relaxed">{item.notice}</span></p>
        </div>}
      </div>
    </div>
    <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-sm">
      <p>Pokalbiai išgalvoti. Tikras botas nuo gruodžio 10 d. atsako žaliuzių įmonės klientams.</p>
      {home && <a href={botPage} className="inline-flex min-h-11 items-center gap-2 text-base font-semibold underline underline-offset-4">Ką dar moka botas<ArrowRight className="size-4" aria-hidden="true" /></a>}
    </div>
  </div></section>
}
