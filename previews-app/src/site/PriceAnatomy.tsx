import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react"
import { ArrowRight, ArrowUp, ChevronLeft, ChevronRight } from "lucide-react"

import { serviceGroups, services } from "./content"
import { details, type ServiceKind } from "./serviceDetails"

// What raises each price, shortened from that service's own price note and price FAQ in serviceDetails.ts.
// The website column repeats the FAQ answer on what raises a website's price.
const priced: Record<string, [kind: ServiceKind, raises: string[]]> = {
  "/paslaugos/svetaines": ["websites", ["Daugiau puslapių", "Turinio valdymas (nuo €450)"]],
  "/paslaugos/el-parduotuves": ["shop", ["Didesnis katalogas", "Prekių variantai", "Daugiau mokėjimo ir pristatymo būdų", "Integracijos"]],
  "/paslaugos/svetainiu-atnaujinimas": ["redesign", ["Dabartinės svetainės apimtis"]],
  "/paslaugos/seo-prieziura": ["seo", ["Nuolatinis SEO darbas (€149 per mėnesį)"]],
  "/paslaugos/kibernetinis-saugumas": ["security", ["Sutvarkymo darbai po patikros"]],
  "/paslaugos/ai-matomumas": ["geo", ["Daugiau tikrinamų klausimų", "Daugiau AI asistentų"]],
  "/paslaugos/programos": ["apps", ["Programos apimtis"]],
  "/paslaugos/ai-agentai": ["ai", ["Daugiau procesų", "Daugiau sujungtų sistemų"]],
  "/paslaugos/integracijos": ["integrations", ["Daugiau sistemų", "Ilgesnė jų grandinė"]],
  "/paslaugos/ai-asistentas": ["chatbot", ["Papildomi kanalai: „Instagram“, „WhatsApp“, svetainė"]],
  "/paslaugos/duomenu-analitika": ["analytics", ["Daugiau duomenų šaltinių", "Daugiau ataskaitų"]],
  "/paslaugos/telegram-discord-botai": ["bots", ["Daugiau boto užduočių", "Integracijos"]],
  "/paslaugos/facebook-reklamos": ["meta", ["Daugiau reklamų", "Priežiūra kas mėnesį"]],
  "/paslaugos/judesio-reklamos": ["motion", ["Ilgesnis video", "Didesnis sudėtingumas"]],
  "/paslaugos/3d-reklamos": ["ads3d", ["Sudėtingesnis produktas", "Ilgesnis video"]],
  "/paslaugos/socialiniu-tinklu-paketas": ["social", ["Daugiau judesio", "Sudėtingesni efektai"]],
}

// 3D objects made for these services (Higgsfield, 31 December 2026), on a transparent background.
const objects: Record<ServiceKind, string> = {
  websites: "website", shop: "shop", redesign: "redesign", seo: "seo", security: "security", geo: "geo", apps: "apps", ai: "ai",
  integrations: "integrations", chatbot: "chatbot", analytics: "analytics", bots: "bots", meta: "meta", motion: "motion", ads3d: "ads3d", social: "social",
}
const heading = "ux-eyebrow mb-3 text-[var(--signal)]"
const line = "price-slab rounded-lg px-4 py-3 font-semibold"
const arrow = "grid size-12 place-items-center rounded-full border border-foreground bg-background hover:bg-foreground hover:text-background"
const count = services.length
const amountOf = (price: string) => price.replace(/^(nuo |Kaina (aptariama )?)/, "")

// What one service's price covers, what raises it and what the client does.
function Anatomy({ service }: { service: (typeof services)[number] }) {
  const [kind, raises] = priced[service.href]
  const detail = details[kind]
  const row = (start: string) => detail.gets.find(([label]) => label.startsWith(start))?.[1]
  const outside = row("Ko kainoje")
  const time = row("Kiek")
  return <>
    <h3 className="sr-only">{service.title}: {service.price}</h3>
    <p className="mx-auto max-w-[52ch] text-center text-lg leading-relaxed md:text-xl">{row("Ką gau")}</p>
    <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
      <div>
        <h4 className={heading}>Įeina į kainą</h4>
        <ul className="grid gap-2.5 md:grid-cols-2">
          {detail.included.items.map((item) => <li key={item} className={`${line} border-l-[6px] border-[var(--signal)] bg-background`}>{item}</li>)}
        </ul>
      </div>
      {raises.length > 0 && <div>
        <h4 className={heading}>Kas didina kainą</h4>
        <ul className="grid gap-2.5">
          {raises.map((item) => <li key={item} className={`${line} flex items-start gap-2 border border-[var(--raise-border)] bg-[var(--raise)]`}><ArrowUp aria-hidden="true" className="mt-1 size-4 shrink-0" />{item}</li>)}
        </ul>
      </div>}
    </div>
    {outside && <div className="mt-8 rounded-lg border-2 border-dashed border-foreground/50 px-5 py-4">
      <h4 className="ux-eyebrow mb-1">Į kainą neįeina</h4>
      <p>{outside}</p>
    </div>}
    <div className="mt-8 grid gap-6 md:grid-cols-3">
      {time && <div className="border-t-2 border-foreground pt-3"><h4 className={heading}>Kiek užtrunka</h4><p>{time}</p></div>}
      <div className="border-t-2 border-foreground pt-3"><h4 className={heading}>Ką darote jūs</h4><p>{row("Ką darote")}</p></div>
      <a href={`/kontaktai/?paslauga=${encodeURIComponent(detail.service)}`} className="inline-flex min-h-14 items-center justify-center gap-3 self-start rounded-md bg-foreground px-6 font-semibold text-background!">
        Aptarti šią kainą<ArrowRight aria-hidden="true" className="size-4" />
      </a>
    </div>
  </>
}

// One service at a time: its 3D object flies in from the left, turns and stops in the middle while the last one leaves to
// the right (the back arrow mirrors it). Styles: "Price stage" in index.css.
export function PriceAnatomy() {
  const [{ active, last, back, turn }, setView] = useState({ active: 0, last: -1, back: false, turn: 0 })
  const stage = useRef<HTMLDivElement>(null)
  const start = useRef<number | null>(null)
  const show = (index: number, reverse = false) => setView(view => {
    const next = ((index % count) + count) % count
    return next === view.active ? view : { active: next, last: view.active, back: reverse, turn: view.turn + 1 }
  })
  // The first object flies in when the visitor reaches the prices, not while they are still above them.
  useEffect(() => {
    if (!stage.current || !("IntersectionObserver" in window)) return
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return
      observer.disconnect()
      setView(view => view.turn ? view : { ...view, turn: 1 })
    }, { threshold: .45 })
    observer.observe(stage.current)
    return () => observer.disconnect()
  }, [])
  const chosen = services[active]
  const amount = amountOf(chosen.price)
  const picture = (index: number) => `/img/services/${objects[priced[services[index].href][0]]}.webp`
  function lean(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !stage.current) return
    const box = stage.current.getBoundingClientRect()
    stage.current.style.setProperty("--ry", `${((event.clientX - box.left) / box.width - .5) * 50}deg`)
    stage.current.style.setProperty("--rx", `${(.5 - (event.clientY - box.top) / box.height) * 24}deg`)
  }
  function swipe(event: PointerEvent<HTMLDivElement>) {
    if (start.current === null) return
    const moved = event.clientX - start.current
    start.current = null
    if (Math.abs(moved) > 40) show(active + (moved > 0 ? 1 : -1), moved < 0)
  }
  function keys(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
    event.preventDefault()
    show(active + (event.key === "ArrowRight" ? 1 : -1), event.key === "ArrowLeft")
  }
  return <>
    <div className="text-center" aria-live="polite">
      <p key={`name-${turn}`} className="price-words text-[clamp(2rem,5vw,4rem)] leading-[1.02] font-bold tracking-[-.035em] text-balance">{chosen.title}</p>
    </div>
    <div ref={stage} role="group" aria-label="Paslaugų kainos" data-back={back || undefined} className="price-stage" onKeyDown={keys} onPointerMove={lean} onPointerDown={event => { start.current = event.clientX }} onPointerUp={swipe} onPointerCancel={() => { start.current = null }}
      onPointerLeave={() => { stage.current?.style.removeProperty("--ry"); stage.current?.style.removeProperty("--rx") }}>
      {last >= 0 && <span key={`out-${turn}`} aria-hidden="true" className="price-fly price-fly-out"><img src={picture(last)} alt="" draggable={false} /></span>}
      <span key={`in-${turn}`} aria-hidden="true" className="price-fly price-fly-in"><span className="price-float"><img src={picture(active)} alt="" draggable={false} /></span></span>
      <span aria-hidden="true" className="price-ground" />
      <button type="button" aria-label="Ankstesnė paslauga" onClick={() => show(active - 1, true)} className={`${arrow} absolute top-1/2 left-0 z-10 -translate-y-1/2 lg:left-[14%]`}><ChevronLeft aria-hidden="true" className="size-6" /></button>
      <button type="button" aria-label="Kita paslauga" onClick={() => show(active + 1)} className={`${arrow} absolute top-1/2 right-0 z-10 -translate-y-1/2 lg:right-[14%]`}><ChevronRight aria-hidden="true" className="size-6" /></button>
    </div>
    <p key={`price-${turn}`} className={`price-words text-center leading-none font-bold tracking-[-.05em] ${amount.length > 11 ? "text-[clamp(2.2rem,6vw,4.75rem)]" : "text-[clamp(4rem,10vw,8rem)]"}`}>{chosen.price.startsWith("nuo ") && <span className="mr-3 text-[.32em] font-semibold tracking-normal">nuo</span>}{amount}</p>
    <label className="mx-auto mt-7 mb-8 block max-w-sm text-center text-sm font-semibold" htmlFor="price-service">Kita paslauga ({count})
      <select id="price-service" value={active} onChange={event => show(Number(event.target.value))} className="mt-2 min-h-12 w-full rounded-md border border-foreground/40 bg-background px-3 text-base font-semibold">
        {serviceGroups.map(group => <optgroup key={group.id} label={group.title}>{services.map((service, index) => service.group === group.id && <option key={service.href} value={index}>{service.title}</option>)}</optgroup>)}
      </select>
    </label>
    {/* Every price stays in the page for search engines; only the chosen one is shown. */}
    {services.map((service, index) => <div key={service.href} hidden={index !== active}><Anatomy service={service} /></div>)}
  </>
}
