import { useState } from "react"
import { ArrowRight, BellRing, Bot, Check, MessageCircle } from "lucide-react"

import { botOffer, prices } from "./pricing"

const wrap = "mx-auto max-w-[1280px] px-5 md:px-8"
export const botPage = "/paslaugos/ai-asistentas/"
const askBot = `/kontaktai/?paslauga=${encodeURIComponent("AI pokalbių botas")}`

// Slim line above the header on every page.
export function OfferBar() {
  return <a href={botPage} className="flex min-h-11 items-center gap-2 py-2 font-semibold underline-offset-4 hover:underline">
    <Bot className="size-4 shrink-0" aria-hidden="true" />
    <span>Pokalbių botas verslui: paruošimas {prices.chatbot}{botOffer.active && ` iki ${botOffer.until}`}</span>
    <ArrowRight className="size-3.5 shrink-0" aria-hidden="true" />
  </a>
}

// The offer states only what is true: today's price, its last day and the price after that day (see pricing.ts).
export function BotPriceCard({ link = false }: { link?: boolean }) {
  return <div className="overflow-hidden rounded-2xl border-2 border-foreground bg-background text-foreground">
    {botOffer.active && <p className="border-b border-[var(--raise-border)] bg-[var(--raise)] px-6 py-3 font-bold">Pradžios kaina galioja iki {botOffer.until}</p>}
    <div className="p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3"><p className="text-lg font-bold">Pokalbių botas</p><span className="rounded-full bg-[var(--signal)] px-4 py-1.5 text-sm font-bold text-white">Rekomenduojame</span></div>
      <div className="mt-4 flex flex-wrap items-end gap-x-8 gap-y-4">
        <p><span className="block text-7xl leading-none font-bold tracking-[-.05em]">{prices.chatbot}</span><span className="mt-2 block text-muted-foreground">paruošimas, vieną kartą</span></p>
        <p><span className="block text-3xl leading-none font-bold tracking-tight">+ {prices.chatbotMonthly}</span><span className="mt-2 block text-muted-foreground">priežiūra per mėnesį</span></p>
      </div>
      {botOffer.active && <dl className="mt-6 grid grid-cols-2 overflow-hidden rounded-lg border border-foreground/25 text-center">
        <div className="bg-foreground p-4 text-white"><dt className="text-sm">Iki {botOffer.until}</dt><dd className="mt-1 text-2xl font-bold">{prices.chatbot}</dd></div>
        <div className="p-4"><dt className="text-sm text-muted-foreground">Nuo {botOffer.nextFrom}</dt><dd className="mt-1 text-2xl font-bold">{botOffer.nextPrice}</dd></div>
      </dl>}
      <ul className="mt-6 space-y-3 border-t border-foreground/20 pt-6">{["Jūsų informacija, bandymai ir įjungimas „Messenger“", "Pranešimai į „Telegram“, kam paskambinti", "Serveris ir DI naudojimas iki sutartos ribos", "Skydelis, kuriame botą valdote jūs"].map(text => <li key={text} className="flex gap-3"><Check className="mt-1 size-4 shrink-0 text-[var(--signal)]" aria-hidden="true" />{text}</li>)}</ul>
      <a href={askBot} style={{ color: "#fff" }} className="cta-glow mt-7 flex min-h-14 items-center justify-center gap-3 rounded-md bg-foreground px-6 font-semibold">Noriu pokalbių boto<ArrowRight className="size-4" aria-hidden="true" /></a>
      {link && <a href={botPage} className="mt-3 flex min-h-12 items-center justify-center gap-2 font-semibold underline underline-offset-4">Ką botas moka</a>}
    </div>
  </div>
}

// Banner between sections of other pages.
export function BotBanner() {
  return <section className="py-10 md:py-14" aria-labelledby="bot-banner-heading"><div className={wrap}>
    <div className="grid items-center gap-8 rounded-2xl bg-foreground p-7 text-white md:p-12 lg:grid-cols-[minmax(0,1fr)_auto]">
      <div>
        <p className="ux-eyebrow text-[#bfe8d8]">Pokalbių botas{botOffer.active && ` · pradžios kaina iki ${botOffer.until}`}</p>
        <h2 id="bot-banner-heading" className="mt-4 max-w-[22ch] text-3xl leading-tight font-bold tracking-tight md:text-5xl">Klientas parašė vakare. Botas jau atsakė.</h2>
        <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-white/85">Atsako pagal jūsų informaciją, paima telefono numerį ir praneša, kam paskambinti.</p>
      </div>
      <div className="lg:text-right">
        <p className="text-6xl leading-none font-bold tracking-[-.05em]">{prices.chatbot}</p>
        <p className="mt-2 text-white/85">paruošimas, tada {prices.chatbotMonthly} per mėnesį</p>
        {botOffer.active && <p className="mt-3 inline-block rounded-md bg-[var(--raise)] px-3 py-1.5 font-bold text-foreground">Nuo {botOffer.nextFrom} – {botOffer.nextPrice}</p>}
        <a href={botPage} style={{ color: "var(--foreground)" }} className="mt-5 flex min-h-[52px] items-center justify-center gap-3 rounded-md bg-white px-6 font-semibold">Pamatyti, kaip veikia<ArrowRight className="size-4" aria-hidden="true" /></a>
      </div>
    </div>
  </div></section>
}

type Line = { from: "client" | "bot" | "owner"; text: string }
const situations: { label: string; title: string; text: string; result: string; chat: Line[]; notice?: string }[] = [
  {
    label: "Klausia kainos", title: "Klientas gauna atsakymą, kol dar domisi.",
    text: "Botas pasako kainą iš jūsų patvirtintos informacijos ir užduoda kitą reikalingą klausimą.",
    result: "Klientui nereikia laukti, kol baigsite darbą.",
    chat: [{ from: "client", text: "Sveiki, kiek kainuoja išvalyti sofą?" }, { from: "bot", text: "Sveiki! Trivietės sofos valymas kainuoja nuo 60 €. Kuriame mieste esate?" }, { from: "client", text: "Klaipėdoje" }, { from: "bot", text: "Į Klaipėdą atvykstame. Palikite telefono numerį, ir meistras paskambins suderinti laiko." }],
  },
  {
    label: "Palieka numerį", title: "Jūs gaunate numerį ir žinote, ko žmogui reikia.",
    text: "Kai klientas palieka telefoną, į „Telegram“ iškart ateina numeris, miestas ir trumpas aprašymas.",
    result: "Skambinate jau žinodami, apie ką kalbėsite.",
    chat: [{ from: "client", text: "Mano numeris +370 600 00000, geriausia po 17 val." }, { from: "bot", text: "Ačiū, perdaviau. Meistras paskambins po 17 val." }],
    notice: "Paskambinti: +370 600 00000. Klaipėda, trivietė sofa, po 17 val.",
  },
  {
    label: "Klausia, ko botas nežino", title: "Ko nežino, to neišgalvoja.",
    text: "Jei atsakymo jūsų informacijoje nėra, botas taip ir pasako, o klausimą perduoda jums.",
    result: "Įrašote atsakymą vieną kartą, o kitam klientui botas jau atsako pats.",
    chat: [{ from: "client", text: "Ar valote ir odinius jachtos baldus?" }, { from: "bot", text: "Tikslaus atsakymo neturiu, todėl nespėliosiu. Perdaviau klausimą meistrui. Kokiu numeriu jums paskambinti?" }],
    notice: "Naujas klausimas: ar valote odinius jachtos baldus? Klientas laukia atsakymo.",
  },
  {
    label: "Skundžiasi", title: "Skundą iškart perima žmogus.",
    text: "Botas nesiginčija ir nieko nežada jūsų vardu. Jis praneša, kad reikia jūsų.",
    result: "Apie nepatenkintą klientą sužinote tuoj pat.",
    chat: [{ from: "client", text: "Vakar valėte, o dėmė liko. Esu nepatenkinta." }, { from: "bot", text: "Suprantu, nemalonu. Perdaviau vadovui, kad su jumis susisiektų." }],
    notice: "Skundas: po vakarykščio valymo liko dėmė. Reikia jūsų atsakymo.",
  },
  {
    label: "Parašote jūs patys", title: "Kai rašote jūs, botas nutyla.",
    text: "Įsitraukus žmogui, botas į pokalbį nebesikiša.",
    result: "Klientas negauna dviejų skirtingų atsakymų.",
    chat: [{ from: "client", text: "Ar galėtumėte atvykti anksčiau?" }, { from: "owner", text: "Sveiki, čia Tomas. Galiu ketvirtadienį 10 val., tinka?" }, { from: "client", text: "Puikiai, ačiū!" }],
  },
]
const names = { client: "Klientas", bot: "Botas", owner: "Jūs" }

// Pick a situation and see the chat the client has and the message the owner gets.
export function BotDemo() {
  const [active, setActive] = useState(0)
  const item = situations[active]
  return <div className="sx-layout">
    <div className="sx-guide">
      <div role="group" aria-label="Pasirinkite situaciją" className="sx-choices">{situations.map((s, index) => <button key={s.label} type="button" aria-pressed={active === index} aria-controls="bot-demo" onClick={() => setActive(index)} className="sx-choice"><span className="sx-number">0{index + 1}</span><span>{s.label}</span><ArrowRight className="ml-auto size-4 shrink-0" aria-hidden="true" /></button>)}</div>
      <div className="sx-explanation">
        <h3 className="text-2xl leading-snug font-semibold tracking-tight">{item.title}</h3>
        <p className="mt-4 leading-relaxed text-muted-foreground">{item.text}</p>
        <p className="sx-result"><Check className="mt-0.5 size-4 shrink-0" aria-hidden="true" />{item.result}</p>
      </div>
    </div>
    <div id="bot-demo" className="sx-canvas" aria-live="polite" aria-atomic="true">
      <div className="flex items-center gap-3 border-b border-foreground/20 bg-secondary px-5 py-4 text-sm"><MessageCircle className="size-5 text-[var(--signal)]" aria-hidden="true" /><span className="font-semibold">Pokalbis su klientu</span><span className="ml-auto text-muted-foreground">Pavyzdys</span></div>
      <ul key={active} className="flex flex-col gap-3 p-5 md:min-h-[21rem] md:p-8">{item.chat.map((line, index) => <li key={line.text} style={{ "--d": `${index * 260}ms` } as React.CSSProperties} className={`bot-line max-w-[85%] rounded-2xl px-4 py-3 leading-relaxed ${line.from === "client" ? "self-start bg-secondary" : line.from === "bot" ? "self-end bg-foreground text-white" : "self-end border-2 border-foreground bg-background"}`}><span className="mb-0.5 block text-xs font-semibold opacity-75">{names[line.from]}</span>{line.text}</li>)}</ul>
      <div key={`n${active}`} className="border-t border-foreground/20 bg-secondary p-5 md:px-8">
        <p className="flex items-center gap-2 text-sm font-semibold"><BellRing className="size-4 text-[var(--signal)]" aria-hidden="true" />Ką gaunate jūs</p>
        <p className="mt-2 leading-relaxed">{item.notice ?? "Pranešimo nėra: jūsų pagalbos dar nereikia."}</p>
      </div>
      <p className="px-5 py-3 text-sm text-muted-foreground md:px-8">Įmonė, kainos ir žinutės šiame pavyzdyje išgalvotos.</p>
    </div>
  </div>
}

// How the bot works, for the bot's own page and the homepage.
export function BotShowcase({ home = false }: { home?: boolean }) {
  return <section className={`py-16 md:py-24 ${home ? "" : "bg-secondary"}`} aria-labelledby="bot-demo-heading"><div className={wrap}>
    <p className="ux-eyebrow">{home ? "Mūsų sukurtas pokalbių botas" : "Išbandykite"}</p>
    <h2 id="bot-demo-heading" className="mt-5 max-w-[22ch] text-3xl leading-tight font-bold tracking-tight md:text-5xl">{home ? "Botas atsako klientams, kai jūs dirbate." : "Paspauskite situaciją ir pamatysite, ką botas daro."}</h2>
    <p className="mt-5 mb-9 max-w-[62ch] text-lg leading-relaxed text-muted-foreground">{home ? "Klientas parašo vakare ar savaitgalį ir iškart gauna atsakymą. Jau dirba žaliuzių ir roletų įmonėje: jos klientams atsako nuo 2026 m. gruodžio 10 d." : "Kairėje pasirinkite, ką rašo klientas. Dešinėje matysite pokalbį ir pranešimą, kurį gaunate jūs."}</p>
    <BotDemo />
  </div></section>
}
