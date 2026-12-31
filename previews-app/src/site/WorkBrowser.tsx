import { useState } from "react"
import { ArrowRight, ArrowUpRight, Monitor, Smartphone } from "lucide-react"

import { caseStudies } from "./caseStudies"
import { liveWorks } from "./otherWorks"

// Every live site in one place: pick a name, scroll the whole page inside the frame, switch between computer and phone.
// The sites forbid being embedded, so these are full-length screenshots (/img/works/full), loaded only when picked.
const works = [
  ...caseStudies.map(({ name, type, url, summary, slug }) => ({ name, type, url, text: summary, shot: slug as string, story: `/darbai/${slug}/` })),
  ...liveWorks.map(({ name, type, url, text, image }) => ({ name, type, url, text, shot: image.slice(image.lastIndexOf("/") + 1, -5), story: "" })),
]

export function WorkBrowser() {
  const [active, setActive] = useState(0)
  const [phone, setPhone] = useState(false)
  const work = works[active]
  const host = new URL(work.url).host.replace(/^www\./, "")
  return <div className="wb">
    <div role="group" aria-label="Pasirinkite svetainę" className="wb-list">{works.map((item, index) => <button key={item.name} type="button" aria-pressed={active === index} aria-controls="wb-stage" onClick={() => setActive(index)}>
      <img src={`/img/works/full/${item.shot}-t.webp`} alt="" width={160} height={100} loading="lazy" decoding="async" />
      <span className="min-w-0"><b className="block text-lg leading-tight">{item.name}</b><span className="wb-type">{item.type}</span></span>
    </button>)}</div>
    <div id="wb-stage" className="min-w-0">
      <div className={`wb-window ${phone ? "wb-phone" : ""}`}>
        <div className="wb-bar">
          <a href={work.url} target="_blank" rel="noopener noreferrer" className="wb-address"><span className="truncate">{host}</span><ArrowUpRight className="size-4 shrink-0" aria-hidden="true" /><span className="sr-only">(naujame lange)</span></a>
          <div role="group" aria-label="Vaizdas" className="flex gap-1">
            <button type="button" aria-pressed={!phone} onClick={() => setPhone(false)}><Monitor className="size-5" aria-hidden="true" /><span>Kompiuteris</span></button>
            <button type="button" aria-pressed={phone} onClick={() => setPhone(true)}><Smartphone className="size-5" aria-hidden="true" /><span>Telefonas</span></button>
          </div>
        </div>
        <div className="wb-desk">
          <div key={`${work.shot}-${phone}`} className="wb-screen" tabIndex={0} role="region" aria-label={`${work.name}: svetainė, slinkite žemyn`} data-lenis-prevent>
            <img src={`/img/works/full/${work.shot}-${phone ? "m" : "d"}.webp`} alt={`${work.name}: visas pradžios puslapis ${phone ? "telefone" : "kompiuteryje"}`} width={phone ? 560 : 1100} height={phone ? 1120 : 700} decoding="async" />
          </div>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-4" aria-live="polite">
        <p className="max-w-[52ch] text-lg leading-snug"><b>{work.name}.</b> {work.text}</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href={work.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-13 items-center gap-3 rounded-md bg-foreground px-6 font-semibold text-background!">Atverti svetainę<ArrowUpRight className="size-4" aria-hidden="true" /><span className="sr-only">(naujame lange)</span></a>
          {work.story && <a href={work.story} className="inline-flex min-h-11 items-center gap-2 border-b border-current font-semibold">Kaip ją kūrėme<ArrowRight className="size-4" aria-hidden="true" /></a>}
        </div>
      </div>
    </div>
  </div>
}
