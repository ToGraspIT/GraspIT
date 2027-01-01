import { BellRing, Bot, MessageCircle } from "lucide-react"

const evening = [
  { icon: MessageCircle, time: "21:47", who: "Klientas", text: "Sveiki, kiek kainuoja išvalyti sofą?" },
  { icon: Bot, time: "21:47", who: "Botas", text: "Trivietės sofos valymas – nuo 60 €. Kuriame mieste esate?" },
  { icon: BellRing, time: "21:49", who: "Žinutė jums", text: "Paskambinti rytoj po 17 val. Klaipėda, trivietė sofa." },
] as const

// The same made-up evening as in BotShowcase, in three messages. They arrive once, one after another; no loop.
export function HeroEvening() {
  return <div className="hero-evening lg:col-span-5">
    <ol>{evening.map(({ icon: Icon, time, who, text }, index) => <li key={who} style={{ "--d": `${700 + index * 900}ms` } as React.CSSProperties} className={index === 2 ? "hero-evening-owner" : undefined}>
      <Icon className="mt-0.5 size-6 shrink-0" aria-hidden="true" />
      <div className="min-w-0 flex-1"><p className="flex justify-between gap-4 font-bold"><span>{who}</span><time className="tabular-nums">{time}</time></p><p className="mt-1 leading-snug">{text}</p></div>
    </li>)}</ol>
    <p className="mt-3 text-sm">Pavyzdys: pokalbis išgalvotas.</p>
  </div>
}
