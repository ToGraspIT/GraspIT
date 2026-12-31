import { useState, type CSSProperties } from "react"
import { ArrowRight, Bot, CalendarDays, Check, CircleHelp, Phone } from "lucide-react"

import { prices } from "./pricing"

const wrap = "mx-auto max-w-[1280px] px-5 md:px-8"
export const panelPage = "/pokalbiu-boto-skydelis/"

// Working copy of the real owner dashboard next to the client's phone, so every press shows its effect. The switches, tones,
// questions and visit times exist in the bot itself (pokalbiu-botas/src/valdymas.ts); the people and texts are invented.
type Line = { from: "client" | "bot"; text: string }
const tones = [
  { label: "Mandagus", reply: "Sveiki! Taip, šeštadienį dirbame iki 14 val. Kurią valandą norėtumėte atvykti?" },
  { label: "Draugiškas", reply: "Sveiki! Taip, šeštadienį laukiame iki 14 val. Kada jums būtų patogu? 🙂" },
  { label: "Dalykiškas", reply: "Laba diena. Šeštadienį dirbame iki 14 val. Kokio laiko pageidautumėte?" },
  { label: "Kuo trumpiau", reply: "Taip, iki 14 val. Kada atvyktumėte?" },
]
const switches = [["answers", "Atsako klientams"], ["comments", "Atsako į komentarus"], ["reminders", "Primena nutilusiems"], ["summary", "Rytinė suvestinė"]] as const
const people: { name: string; need: string; chat: Line[] }[] = [
  { name: "Rasa, Klaipėda", need: "Trivietė sofa, po 17 val.", chat: [{ from: "client", text: "Kiek kainuoja išvalyti sofą?" }, { from: "bot", text: "Sveiki! Trivietės sofos valymas – nuo 60 €. Kuriame mieste esate?" }, { from: "client", text: "Klaipėda, 8 600 00000, geriausia po 17 val." }, { from: "bot", text: "Ačiū! Meistras jums paskambins." }] },
  { name: "Mantas, Palanga", need: "Du foteliai, šią savaitę", chat: [{ from: "client", text: "Ar atvažiuojat į Palangą? Du foteliai." }, { from: "bot", text: "Sveiki! Taip, į Palangą atvykstame. Palikite numerį, ir meistras paskambins." }, { from: "client", text: "8 600 00000, reiktų šią savaitę" }, { from: "bot", text: "Ačiū! Meistras jums paskambins." }] },
  { name: "Ieva, Kretinga", need: "Kilimas 2 × 3 m", chat: [{ from: "client", text: "Ar valote kilimus? 2 × 3 m, Kretinga" }, { from: "bot", text: "Sveiki! Taip, valome. Kainą pasakys meistras. Kokiu numeriu paskambinti?" }, { from: "client", text: "8 600 00000" }, { from: "bot", text: "Ačiū! Meistras jums paskambins." }] },
]
const days = ["Pr", "An", "Tr", "Kt", "Pn"]
const dayNames = ["Pirmadienį", "Antradienį", "Trečiadienį", "Ketvirtadienį", "Penktadienį"]
const halves = ["ryte", "po pietų"]
const tabs = [[Phone, "Skambučiai"], [Bot, "Botas"], [CircleHelp, "Klausimai"], [CalendarDays, "Laikai"]] as const
const effects = ["Pasirinkite žmogų ir pamatysite jo pokalbį.", "Pakeiskite toną ir žiūrėkite, kaip pasikeičia atsakymas.", "Atsakykite vieną kartą. Toliau atsako botas.", "Klientas gali rinktis tik jūsų pažymėtus laikus."]

export function OwnerPanel() {
  const [tab, setTab] = useState(0)
  const [person, setPerson] = useState(0)
  const [called, setCalled] = useState<number[]>([])
  const [on, setOn] = useState<Record<string, boolean>>({ answers: true, comments: true, reminders: true, summary: true })
  const [tone, setTone] = useState(0)
  const [draft, setDraft] = useState("Taip, valome. Odinio krėslo valymas – nuo 35 €.")
  const [answer, setAnswer] = useState("")
  const [times, setTimes] = useState(["1-1", "3-0", "4-1"])
  const waiting = people.length - called.length
  const offered = [...times].sort().slice(0, 4).map(code => { const [day, half] = code.split("-").map(Number); return `${dayNames[day]} ${halves[half]}` })

  let chat: Line[] = people[person].chat
  let note = ""
  if (tab === 1) {
    chat = [{ from: "client", text: "Ar dirbate šeštadienį?" }]
    if (on.answers) chat = [...chat, { from: "bot", text: tones[tone].reply }]
    else note = "Botas išjungtas. Ši žinutė atėjo jums į „Telegram“."
  }
  if (tab === 2) chat = [{ from: "client", text: "Ar valote odinius krėslus?" }, { from: "bot", text: answer || "Tikslaus atsakymo neturiu, todėl nespėliosiu. Perdaviau klausimą meistrui." }]
  if (tab === 3) {
    chat = [{ from: "client", text: "Norėčiau, kad atvyktumėte. 8 600 00000" }, { from: "bot", text: offered.length ? "Ačiū! Pasirinkite, kada patogu. Laiką dar patvirtinsime." : "Ačiū! Meistras jums paskambins." }]
  }
  const chatKey = `${tab}-${person}-${tone}-${on.answers}-${answer}-${times.join()}`

  return <section className="bg-secondary py-14 md:py-20" aria-labelledby="panel-heading"><div className={wrap}>
    <h2 id="panel-heading" className="max-w-[18ch] text-3xl leading-tight font-bold tracking-tight md:text-5xl">Paspauskite. Klientas iškart mato.</h2>
    <p className="mt-4 text-lg">Taip atrodo valdymas. Žmonės ir pokalbiai išgalvoti.</p>
    <div className="panel mt-9 md:mt-12">
      <div className="panel-app">
        <div role="group" aria-label="Skydelio skyriai" className="panel-tabs">{tabs.map(([Icon, label], index) => <button key={label} type="button" aria-pressed={tab === index} onClick={() => setTab(index)}><Icon className="size-5" aria-hidden="true" /><span>{label}</span></button>)}</div>
        <div className="panel-body">
          {tab === 0 && <>
            <h3 className="flex items-end gap-4"><span className="text-8xl leading-[.8] font-bold tracking-[-.06em] tabular-nums" aria-live="polite">{waiting}</span><span className="text-xl leading-tight font-semibold">{waiting ? <>laukia<br />skambučio</> : <>visiems<br />paskambinta</>}</span></h3>
            <ul className="mt-7 grid gap-2">{people.map(({ name, need }, index) => {
              const done = called.includes(index)
              return <li key={name} className={`flex items-center gap-2 rounded-lg pr-3 ${person === index ? "bg-[var(--raise)]" : "bg-secondary"}`}>
                <button type="button" aria-pressed={person === index} onClick={() => setPerson(index)} className="min-h-16 flex-1 cursor-pointer px-4 py-3 text-left"><span className={`block font-bold ${done ? "line-through" : ""}`}>{name}</span><span className="block text-[.9375rem]">{need}</span></button>
                <button type="button" aria-pressed={done} aria-label={`${name}: paskambinau`} onClick={() => setCalled(done ? called.filter(i => i !== index) : [...called, index])} className={`grid size-12 shrink-0 cursor-pointer place-items-center rounded-full border-2 border-foreground ${done ? "bg-foreground text-white" : "bg-white"}`}>{done ? <Check className="size-5" aria-hidden="true" /> : <Phone className="size-5" aria-hidden="true" />}</button>
              </li>
            })}</ul>
          </>}
          {tab === 1 && <>
            <h3 className="text-2xl font-bold tracking-tight">Ką botas daro</h3>
            <ul className="mt-3">{switches.map(([id, label]) => <li key={id} className="border-b border-foreground/15"><button type="button" role="switch" aria-checked={on[id]} onClick={() => setOn({ ...on, [id]: !on[id] })} className="dash-switch"><span>{label}</span><i aria-hidden="true" /></button></li>)}</ul>
            <h3 className="mt-8 text-2xl font-bold tracking-tight">Kaip botas kalba</h3>
            <div role="group" aria-label="Pasirinkite toną" className="mt-4 flex flex-wrap gap-2">{tones.map((item, index) => <button key={item.label} type="button" aria-pressed={tone === index} onClick={() => setTone(index)} className={`min-h-11 cursor-pointer rounded-full border-2 border-foreground px-4 font-semibold ${tone === index ? "bg-foreground text-white" : ""}`}>{item.label}</button>)}</div>
          </>}
          {tab === 2 && <>
            <h3 className="text-2xl font-bold tracking-tight">Ko botas dar nežino</h3>
            <p className="mt-5 rounded-lg bg-[var(--raise)] p-5 text-lg font-semibold">Ar valote odinius krėslus?</p>
            <form onSubmit={event => { event.preventDefault(); setAnswer(draft.trim()) }}>
              <label htmlFor="panel-answer" className="mt-6 block font-semibold">Jūsų atsakymas</label>
              <textarea id="panel-answer" rows={3} maxLength={160} value={draft} onChange={event => setDraft(event.target.value)} className="mt-2 w-full rounded-lg border border-foreground/50 bg-white p-4 text-lg" />
              <button type="submit" disabled={!draft.trim()} className="mt-3 inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-md bg-foreground px-6 font-semibold text-white disabled:opacity-50"><Check className="size-5" aria-hidden="true" />Patvirtinti</button>
            </form>
            {answer && <button type="button" onClick={() => setAnswer("")} className="mt-2 min-h-11 cursor-pointer font-semibold underline underline-offset-4">Pradėti iš naujo</button>}
          </>}
          {tab === 3 && <>
            <h3 className="text-2xl font-bold tracking-tight">Kada galite atvykti</h3>
            <div className="mt-6 grid grid-cols-5 gap-2">{days.map((day, d) => <div key={day} className="grid gap-2 text-center"><span className="font-bold" aria-hidden="true">{day}</span>{halves.map((half, h) => {
              const code = `${d}-${h}`
              const picked = times.includes(code)
              return <button key={half} type="button" aria-pressed={picked} aria-label={`${dayNames[d]} ${half}`} onClick={() => setTimes(picked ? times.filter(t => t !== code) : [...times, code])} className={`grid min-h-16 cursor-pointer place-items-center rounded-lg text-xs leading-tight font-semibold sm:text-sm ${picked ? "bg-[var(--signal)] text-white" : "bg-secondary"}`}><span className="max-w-[6ch]">{half}</span></button>
            })}</div>)}</div>
            <p className="mt-6 text-lg">Klientui pasirinkus, laiką patvirtinate jūs.</p>
          </>}
        </div>
      </div>
      <div className="panel-client">
        <p className="max-w-[24ch] text-xl leading-snug font-semibold md:text-2xl">{effects[tab]}</p>
        <div className="panel-phone">
          <p className="border-b border-foreground/15 px-5 pt-5 pb-3 text-center font-bold">Kliento telefonas</p>
          <div aria-live="polite" aria-atomic="true" className="flex min-h-[21rem] flex-col gap-3 p-4">
            <ul key={chatKey} className="flex flex-col gap-3">{chat.map((line, index) => <li key={line.text} style={{ "--d": `${index * 140}ms` } as CSSProperties} className={`bot-line max-w-[88%] rounded-2xl px-4 py-2.5 leading-snug ${line.from === "client" ? "self-end bg-foreground text-white" : "self-start bg-secondary"}`}><span className="sr-only">{line.from === "client" ? "Klientas: " : "Botas: "}</span>{line.text}</li>)}</ul>
            {tab === 3 && offered.length > 0 && <ul aria-label="Klientui siūlomi laikai" className="flex flex-wrap gap-2">{offered.map(time => <li key={time} className="rounded-full border-2 border-[var(--signal)] px-3 py-1.5 text-sm font-semibold">{time}</li>)}</ul>}
            {note && <p className="rounded-lg bg-[var(--raise)] p-4 font-semibold">{note}</p>}
          </div>
        </div>
      </div>
    </div>
    <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
      <a href={`/kontaktai/?paslauga=${encodeURIComponent("AI pokalbių botas")}`} className="inline-flex min-h-14 items-center gap-3 rounded-md bg-foreground px-7 font-semibold text-background! max-sm:w-full max-sm:justify-center">Noriu tokio boto<ArrowRight className="size-4" aria-hidden="true" /></a>
      <p className="text-lg"><strong>{prices.chatbot}</strong> paruošimas ir <strong>{prices.chatbotMonthly}</strong> per mėnesį. Skydelis įskaičiuotas.</p>
    </div>
  </div></section>
}

// Link to the dashboard page: it is not in the top menu, only next to the bot and its price.
export function PanelTeaser() {
  return <section className="py-14 md:py-20" aria-labelledby="panel-teaser-heading"><div className={wrap}>
    <a href={panelPage} className="panel-teaser group">
      <span className="block">
        <span id="panel-teaser-heading" role="heading" aria-level={2} className="block max-w-[14ch] text-3xl leading-tight font-bold tracking-tight md:text-5xl">Botą valdote patys, iš telefono.</span>
        <span className="mt-7 inline-flex min-h-14 items-center gap-3 rounded-md bg-white px-7 font-semibold text-foreground">Išbandyti skydelį<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
      </span>
      <span aria-hidden="true" className="panel-mini">
        <span className="flex items-end gap-3"><b className="text-7xl leading-[.8] tracking-[-.06em]">3</b><span className="text-lg leading-tight font-semibold">laukia<br />skambučio</span></span>
        {people.map(({ name, need }) => <span key={name} className="flex items-center justify-between gap-3 border-t border-foreground/25 pt-3"><span><b className="block">{name}</b><span className="text-sm">{need}</span></span><Phone className="size-5" /></span>)}
      </span>
    </a>
  </div></section>
}
