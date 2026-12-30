import { useState } from "react"
import { Check, Phone } from "lucide-react"

const wrap = "mx-auto max-w-[1280px] px-5 md:px-8"

// Working miniature of the real owner dashboard. Every switch and tone here exists in the bot itself
// (pokalbiu-botas/src/valdymas.ts); the people and numbers are invented.
const tones = [
  { label: "Draugiškas", reply: "Sveiki! Taip, šeštadienį dirbame iki 14 val. Kada jums būtų patogu? 🙂" },
  { label: "Dalykiškas", reply: "Laba diena. Šeštadienį dirbame iki 14 val. Kokio laiko pageidautumėte?" },
  { label: "Mandagus", reply: "Sveiki! Šeštadienį dirbame iki 14 val. Kurią valandą norėtumėte atvykti?" },
]
const switches = [["answers", "Atsako klientams"], ["comments", "Atsako į komentarus"], ["reminders", "Primena nutilusiems"], ["summary", "Rytinė suvestinė"]] as const
const people = [["Rasa, Klaipėda", "Trivietė sofa, po 17 val."], ["Mantas, Palanga", "Du foteliai, šią savaitę"], ["Ieva, Kretinga", "Kilimas, klausė kainos"], ["Jonas, Gargždai", "Automobilio salonas"], ["Lina, Klaipėda", "Čiužinys, rytoj ryte"]]

export function BotDashboard() {
  const [on, setOn] = useState<Record<string, boolean>>({ answers: true, comments: true, reminders: true, summary: true })
  const [tone, setTone] = useState(0)
  const [called, setCalled] = useState<number[]>([])
  const waiting = people.length - called.length
  return <section className="py-14 md:py-20" aria-labelledby="dashboard-heading"><div className={wrap}>
    <h2 id="dashboard-heading" className="max-w-[20ch] text-3xl leading-tight font-bold tracking-tight md:text-5xl">Botą valdote patys, iš telefono.</h2>
    <p className="mt-4 text-lg text-muted-foreground">Paspaudykite. Taip atrodo valdymas, tik žmonės išgalvoti.</p>
    <div className="dash mt-9 md:mt-12">
      <div className="dash-call">
        <h3 className="flex items-end gap-4"><span className="text-8xl leading-[.8] font-bold tracking-[-.06em] tabular-nums" aria-live="polite">{waiting}</span><span className="text-xl leading-tight font-semibold">{waiting ? <>laukia<br />skambučio</> : <>visiems<br />paskambinta</>}</span></h3>
        <ul className="mt-7">{people.map(([name, need], index) => {
          const done = called.includes(index)
          return <li key={name} className="flex items-center justify-between gap-4 border-t border-foreground/25 py-3.5"><p className={done ? "line-through opacity-60" : ""}><span className="block font-bold">{name}</span><span className="block text-[.9375rem]">{need}</span></p>
            <button type="button" aria-pressed={done} aria-label={`${name}: paskambinau`} onClick={() => setCalled(done ? called.filter(i => i !== index) : [...called, index])} className={`grid size-12 shrink-0 place-items-center rounded-full border-2 border-foreground ${done ? "bg-foreground text-white" : "hover:bg-white"}`}>{done ? <Check className="size-5" aria-hidden="true" /> : <Phone className="size-5" aria-hidden="true" />}</button></li>
        })}</ul>
      </div>
      <div className="dash-switches"><h3 className="text-xl font-semibold">Ką botas daro</h3>
        <ul className="mt-4">{switches.map(([id, label]) => <li key={id}><button type="button" role="switch" aria-checked={on[id]} onClick={() => setOn({ ...on, [id]: !on[id] })} className="dash-switch"><span>{label}</span><i aria-hidden="true" /></button></li>)}</ul>
      </div>
      <div className="dash-tone"><h3 className="text-xl font-semibold">Kaip botas kalba</h3>
        <div role="group" aria-label="Pasirinkite toną" className="mt-4 flex flex-wrap gap-2">{tones.map((item, index) => <button key={item.label} type="button" aria-pressed={tone === index} onClick={() => setTone(index)} className={`min-h-11 rounded-full border-2 border-white px-4 font-semibold ${tone === index ? "bg-white text-foreground" : ""}`}>{item.label}</button>)}</div>
        <p aria-live="polite" className="mt-6 text-lg leading-relaxed md:min-h-[5.2em] md:text-xl">{on.answers ? `„${tones[tone].reply}“` : "Botas išjungtas. Klientų žinutės ateina tiesiai jums į „Telegram“."}</p>
      </div>
    </div>
  </div></section>
}
