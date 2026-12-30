import { useState, type FormEvent } from "react"
import { ArrowRight, Check, MousePointer2, LayoutTemplate, Layers, Image, MessageSquare, Tag, Users, Newspaper, CircleHelp } from "lucide-react"

import { briefKey } from "./inquiryDraft"
import { bookingUrl } from "./settings"
import { details, type ServiceKind } from "./serviceDetails"

const wrap = "mx-auto max-w-[1280px] px-5 md:px-8"
const scenarios = [
  { title: "Klientai rašo vakare, o atsakote rytoj.", text: "Pokalbių botas atsako iškart, paima numerį ir praneša, kam paskambinti.", link: "Kaip veikia botas", href: "/paslaugos/ai-asistentas/", example: "Pavyzdys: montavimas, remontas, autoservisas." },
  { title: "Apie jus žino tik pažįstami.", text: "Reklama parodo jus žmonėms jūsų mieste.", link: "Kiek kainavo tikra reklama", href: "/paslaugos/facebook-reklamos/", example: "Pavyzdys: langai, remontas, grožis." },
  { title: "Klientai vis klausia to paties telefonu.", text: "Atsakymai vienoje vietoje, kurią galima nusiųsti klientui.", link: "Pristatyti paslaugas", href: "/paslaugos/svetaines/", example: "Pavyzdys: meistras, specialistas, paslaugų įmonė." },
  { title: "Darbus rodote tik socialiniuose tinkluose.", text: "Darbų galerija padeda žmogui greitai rasti, kas jam aktualu.", link: "Pamatyti paslaugų svetainės pavyzdį", href: "/darbai/kalvita/", example: "Pavyzdys: individualūs gaminiai, remontas, kūrybinės paslaugos." },
  { title: "Prekes užsako per žinutes.", text: "Pirkėjas išsirenka ir užsako pats.", link: "Aptarti el. parduotuvę", href: "/paslaugos/el-parduotuves/", example: "Pavyzdys: nedidelis prekių ženklas ar specializuotas katalogas." },
]

export function ServiceScenarios() {
  return <section className="py-16 md:py-24" aria-labelledby="situations-heading"><div className={wrap}><p className="ux-eyebrow">Jūsų situacija</p><div className="mt-5 grid gap-5 lg:grid-cols-2"><h2 id="situations-heading" className="max-w-[22ch] text-3xl font-bold leading-tight tracking-tight md:text-5xl">Atpažįstate savo kasdienybę?</h2><p className="max-w-[45ch] text-lg leading-relaxed text-muted-foreground">Pradėti galima nuo to, kas šiandien nepatogu jums ar jūsų klientams. Iš to ir atsiranda sprendimas.</p></div><div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-6 lg:[&>*]:col-span-2 lg:[&>*:nth-child(-n+2)]:col-span-3">{scenarios.map((item, index) => <article key={item.title} className="ux-panel flex flex-col bg-secondary p-6 md:p-8"><p className="ux-eyebrow text-muted-foreground">0{index + 1}</p><h3 className="mt-6 text-2xl font-semibold leading-tight tracking-tight">{item.title}</h3><p className="mt-5 leading-relaxed">{item.text}</p><p className="mt-4 text-sm leading-relaxed text-muted-foreground">{item.example}</p><a href={item.href} className="ux-text-link mt-auto pt-7">{item.link}<ArrowRight className="size-4 shrink-0" /></a></article>)}</div></div></section>
}

const structure = [
  { label: "Prisistatymas", question: "Ar čia rasiu tai, ko ieškau?", purpose: "Pirmas ekranas trumpai pasako, kuo užsiimate, kam padedate ir nuo ko pradėti.", result: "Lankytojas supranta jūsų pasiūlymą.", icon: LayoutTemplate },
  { label: "Paslaugos", question: "Kuris sprendimas tinka man?", purpose: "Atskiros paslaugų kortelės padeda palyginti galimybes ir pasirinkti pagal savo poreikį.", result: "Lankytojas atpažįsta jam tinkamą paslaugą.", icon: Layers },
  { label: "Darbų pavyzdžiai", question: "Kaip tai atrodo praktiškai?", purpose: "Atlikti darbai su trumpu kontekstu parodo, kaip jūsų paslauga pritaikoma iš tikrųjų.", result: "Lankytojas gali įvertinti jūsų darbą.", icon: Image },
  { label: "Kainos", question: "Kiek tai kainuos?", purpose: "Aiškios kainos ir tai, kas į jas įeina, leidžia apsispręsti be nepatogių klausimų.", result: "Lankytojas žino eilės tvarką ir gali rašyti drąsiau.", icon: Tag },
  { label: "Apie mus", question: "Kas už to stovi?", purpose: "Veidai, vardai ir darbo būdas parodo, su kuo žmogus kalbėsis.", result: "Lankytojas pasitiki žmonėmis, ne tik puslapiu.", icon: Users },
  { label: "Blogas", question: "Ar jie išmano savo sritį?", purpose: "Straipsniai atsako į dažnus klausimus ir padeda surasti jus paieškoje.", result: "Lankytojas randa atsakymą ir lieka pas jus.", icon: Newspaper },
  { label: "DUK", question: "O jei turiu klausimą?", purpose: "Dažniausi klausimai vienoje vietoje pašalina abejones dar prieš pokalbį.", result: "Lankytojas atsako į abejones pats.", icon: CircleHelp },
  { label: "Susisiekimas", question: "Kaip pradėti pokalbį?", purpose: "Aiškūs kontaktai ir trumpa forma padeda kreiptis net tada, kai žmogus dar nežino visų detalių.", result: "Lankytojas žino kitą žingsnį.", icon: MessageSquare },
] as const

export function StructureExplorer() {
  const [active, setActive] = useState(0)
  const item = structure[active]
  const choose = (index: number) => setActive(index)
  const sectionProps = (index: number) => ({
    type: "button" as const,
    onClick: () => choose(index),
    "aria-pressed": active === index,
    "aria-label": `${structure[index].label}: parodyti paskirtį`,
    "aria-controls": "structure-explanation",
    className: `sx-page-block sx-block-${index}`,
  })
  return <section className="bg-secondary py-12 md:py-16" aria-labelledby="structure-heading"><div className={wrap}>
    <p className="ux-eyebrow">Kaip planuojame jūsų svetainę</p>
    <h2 id="structure-heading" className="mt-5 max-w-[24ch] text-3xl font-bold leading-tight tracking-tight md:text-5xl">Nuo pirmo įspūdžio iki užklausos.</h2>
    <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-muted-foreground">Žemiau — supaprastintas svetainės maketas. Paspauskite jo dalį ir sužinokite, ką ji padeda padaryti lankytojui.</p>
    <div className="sx-layout mt-9">
      <div className="sx-guide">
        <div role="group" aria-label="Pasirinkite svetainės dalį" className="sx-choices">{structure.map((part, index) => {
          const Icon = part.icon
          return <button key={part.label} type="button" aria-pressed={active === index} aria-controls="structure-explanation" onClick={() => choose(index)} className="sx-choice"><span className="sx-number">0{index + 1}</span><Icon className="size-4 shrink-0" aria-hidden="true" /><span>{part.label}</span><ArrowRight className="ml-auto size-4 shrink-0" aria-hidden="true" /></button>
        })}</div>
        <div id="structure-explanation" className="sx-explanation" aria-live="polite" aria-atomic="true">
          <p className="ux-eyebrow text-muted-foreground">Lankytojo klausimas / 0{active + 1}</p>
          <h3 className="mt-4 text-2xl font-semibold leading-snug tracking-tight">„{item.question}“</h3>
          <p className="mt-4 leading-relaxed text-muted-foreground">{item.purpose}</p>
          <p className="sx-result"><Check className="mt-0.5 size-4 shrink-0" aria-hidden="true" />{item.result}</p>
        </div>
      </div>
      <div className="sx-canvas" aria-label="Interaktyvus svetainės maketas">
        <div className="sx-browser"><span className="sx-browser-dots" aria-hidden="true"><i /><i /><i /></span><span>jūsų-svetainė.lt</span><span className="sx-demo-label">Maketas</span></div>
        <div className="sx-page" role="group" aria-label="Paspauskite maketo dalį">
          <div className="sx-page-nav" aria-hidden="true"><span className="sx-logo"><span /> JŪSŲ ŽENKLAS</span><span className="sx-nav-lines"><i /><i /><i /></span></div>
          <button {...sectionProps(0)}><span className="sx-block-label"><span>01</span> Prisistatymas</span><span className="sx-hero-content"><span><span className="sx-mock-heading">Jūsų veikla.<br />Aiškiai.</span><span className="sx-mock-copy">Ką siūlote ir kam padedate.</span><span className="sx-mock-action">Pagrindinis veiksmas <ArrowRight className="size-3" aria-hidden="true" /></span></span><span className="sx-abstract-hero" aria-hidden="true"><i /><i /><i /></span></span></button>
          <button {...sectionProps(1)}><span className="sx-block-label"><span>02</span> Paslaugos</span><span className="sx-service-grid">{[1,2,3].map(number => <span key={number} className="sx-mini-card"><span className="sx-mini-icon" aria-hidden="true">0{number}</span><span className="sx-mini-title">Paslauga {number}</span><span className="sx-skeleton-lines" aria-hidden="true"><i /><i /></span></span>)}</span></button>
          <button {...sectionProps(2)}><span className="sx-block-label"><span>03</span> Darbų pavyzdžiai</span><span className="sx-work-grid">{[1,2,3].map(number => <span key={number} className="sx-mini-work"><span className={`sx-work-art sx-work-art-${number}`} aria-hidden="true"><i /><i /></span><span className="sx-mini-title">Projektas {number}</span></span>)}</span></button>
          <button {...sectionProps(3)}><span className="sx-block-label"><span>04</span> Kainos</span><span className="sx-rows">{[1,2,3].map(number => <span key={number} className="sx-row"><span className="sx-mini-title">Paketas {number}</span><span className="sx-row-tag">€</span></span>)}</span></button>
          <div className="sx-pair">
            <button {...sectionProps(4)}><span className="sx-block-label"><span>05</span> Apie mus</span><span className="sx-people" aria-hidden="true"><i /><i /><span className="sx-skeleton-lines"><i /><i /></span></span></button>
            <button {...sectionProps(5)}><span className="sx-block-label"><span>06</span> Blogas</span><span className="sx-rows">{[1,2,3].map(number => <span key={number} className="sx-row"><i className="sx-row-thumb" aria-hidden="true" /><span className="sx-skeleton-lines" aria-hidden="true"><i /><i /></span></span>)}</span></button>
          </div>
          <button {...sectionProps(6)}><span className="sx-block-label"><span>07</span> DUK</span><span className="sx-rows">{[1,2,3].map(number => <span key={number} className="sx-row"><span className="sx-skeleton-lines" aria-hidden="true"><i /></span><span className="sx-row-tag" aria-hidden="true">+</span></span>)}</span></button>
          <button {...sectionProps(7)}><span className="sx-block-label"><span>08</span> Susisiekimas</span><span className="sx-contact-content"><span className="sx-contact-title">Pradėkime<br />pokalbį.</span><span className="sx-form-outline" aria-hidden="true"><span>Vardas <i /></span><span>El. paštas <i /></span><span className="sx-form-send">Užklausos veiksmas <ArrowRight className="size-3" /></span></span></span></button>
        </div>
        <p className="sx-caption"><MousePointer2 className="size-4 shrink-0" aria-hidden="true" />Pasirinkite bet kurį iš 8 maketo blokų. Tai tik demonstracija, duomenų čia vesti nereikia.</p>
      </div>
    </div>
    <div className="mt-7 flex flex-wrap items-center justify-between gap-4"><p className="max-w-[52ch] text-sm leading-relaxed text-muted-foreground">Jūsų svetainei dalių skaičių ir jų eiliškumą parinksime pagal verslo tikslą.</p><a href="/kontaktai/?paslauga=Svetain%C4%97" className="ux-text-link">Aptarti savo svetainę<ArrowRight className="size-4" /></a></div>
  </div></section>
}

export function PackageScope() {
  return <section className="py-16 md:py-24" aria-labelledby="scope-heading"><div className={wrap}><p className="ux-eyebrow">Kas bus sukurta</p><h2 id="scope-heading" className="mt-5 max-w-[23ch] text-3xl font-bold tracking-tight md:text-5xl">Kaina lengviau suprantama, kai matote apimtį.</h2><div className="mt-10 grid gap-4 lg:grid-cols-2"><article className="ux-panel bg-secondary p-6 md:p-9"><h3 className="text-2xl font-semibold tracking-tight">Iki 4 puslapių — pavyzdinė struktūra</h3><ol className="mt-6">{[["Pradžia", "Kas esate, ką darote ir kaip susisiekti."], ["Paslaugos", "Ką siūlote ir kokiam klientui tai tinka."], ["Darbai arba apie mus", "Pavyzdžiai ir kontekstas pasitikėjimui."], ["Kontaktai", "Aiškus kelias iki užklausos."]].map(([title, text], index) => <li key={title} className="flex gap-4 border-t border-foreground/20 py-4"><span className="text-xs text-muted-foreground">0{index + 1}</span><div><h4 className="font-semibold">{title}</h4><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p></div></li>)}</ol><p className="mt-4 text-sm text-muted-foreground">Puslapių paskirtį galime keisti pagal jūsų veiklą. Tai apimties pavyzdys.</p></article><div className="grid gap-4"><article className="ux-panel p-6 md:p-9"><h3 className="text-xl font-semibold">Ką paruošiame kartu?</h3><ul className="mt-5 space-y-3">{["Puslapių ir pagrindinių veiksmų planą", "Turinio bei nuotraukų sąrašą", "Sutartą dizainą, pritaikymą ekranams ir patikrą"].map(text => <li key={text} className="flex gap-3"><Check className="mt-1 size-4 shrink-0" />{text}</li>)}</ul></article><article className="ux-panel bg-foreground p-6 text-white md:p-9"><h3 className="text-xl font-semibold">Kas aptariama papildomai?</h3><p className="mt-4 leading-relaxed text-white/80">Domenas ir talpinimas, tekstų rašymas, mokamos integracijos, papildomos kalbos ir didesnės funkcijos. Prieš pradėdami įvardijame, kas įtraukta į jūsų pasiūlymą.</p></article></div></div></div></section>
}


const briefField = "mt-2 min-h-12 w-full rounded-md border border-foreground/30 bg-background px-3 py-3 text-base"

// "Kam tinka", "Kas įeina", FAQ and the three-question brief shared by all service pages.
export function ServiceDetails({ kind }: { kind: ServiceKind }) {
  const d = details[kind]
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const answers = d.questions.map((q, i) => [q.line, data.get(`${d.id}-${i}`)])
    try { sessionStorage.setItem(briefKey, JSON.stringify({ service: d.service, answers })) } catch { /* storage blocked: the contact form opens empty */ }
    window.location.href = `/kontaktai/?paslauga=${encodeURIComponent(d.service)}`
  }
  return <>
    <section className="py-16 md:py-24" aria-labelledby={`${d.id}-gets-heading`}><div className={wrap}>
      <p className="ux-eyebrow">Trumpai</p>
      <h2 id={`${d.id}-gets-heading`} className="mt-5 max-w-[22ch] text-3xl font-bold leading-tight tracking-tight md:text-5xl">Ką gausite ir ką darote jūs.</h2>
      <dl className="mt-10 max-w-[900px] border-b border-foreground/30">{d.gets.map(([label, text], index) => <div key={label} className="grid gap-2 border-t border-foreground/30 py-5 sm:grid-cols-[14rem_1fr] sm:gap-8"><dt className="flex gap-4 font-semibold"><span className="ux-eyebrow text-[var(--signal)]">0{index + 1}</span>{label}</dt><dd className="text-lg leading-relaxed">{text}</dd></div>)}</dl>
    </div></section>
    <section className="bg-secondary py-16 md:py-24" aria-labelledby={`${d.id}-fit-heading`}><div className={wrap}>
      <p className="ux-eyebrow">{d.fit.eyebrow}</p>
      <h2 id={`${d.id}-fit-heading`} className="mt-5 max-w-[22ch] text-3xl font-bold leading-tight tracking-tight md:text-5xl">{d.fit.heading}</h2>
      <div className="mt-10 grid gap-4 lg:grid-cols-3">{d.fit.items.map((item, index) => <article key={item.title} className="ux-panel bg-secondary p-6 md:p-8"><p className="ux-eyebrow text-muted-foreground">0{index + 1}</p><h3 className="mt-6 text-2xl font-semibold leading-tight tracking-tight">{item.title}</h3><p className="mt-5 leading-relaxed">{item.text}</p><p className="mt-4 text-sm leading-relaxed text-muted-foreground">{item.example}</p></article>)}</div>
    </div></section>
    {/* The bot page shows its price and what is in it on the ticket above. */}
    {kind !== "chatbot" && <section className="py-16 md:py-24" aria-labelledby={`${d.id}-included-heading`}><div className={`${wrap} grid gap-10 lg:grid-cols-2`}>
      <div>
        <p className="ux-eyebrow">Kas įeina</p>
        <h2 id={`${d.id}-included-heading`} className="mt-5 max-w-[16ch] text-3xl font-bold leading-tight tracking-tight md:text-5xl">{d.packages ? (d.packages.length === 2 ? "Du paketai." : "Trys paketai.") : "Kas įskaičiuota."}</h2>
        <p className="mt-5 max-w-[45ch] text-lg leading-relaxed text-muted-foreground">{d.included.note}</p>
        {d.packages && <div className="mt-8 grid gap-4">{d.packages.map(pack => <article key={pack.name} className="ux-panel p-6"><p className="ux-eyebrow text-muted-foreground">{pack.name}</p><p className="mt-3 text-3xl font-bold">{pack.price}</p><p className="mt-3 leading-relaxed">{pack.text}</p></article>)}</div>}
      </div>
      <ul className="space-y-3">{d.included.items.map(text => <li key={text} className="ux-panel flex gap-3 bg-secondary p-4"><Check className="mt-1 size-4 shrink-0" aria-hidden="true" />{text}</li>)}</ul>
    </div></section>}
    <section className="bg-secondary py-16 md:py-24" aria-labelledby={`${d.id}-faq-heading`}><div className={wrap}>
      <p className="ux-eyebrow">Dažni klausimai</p>
      <h2 id={`${d.id}-faq-heading`} className="mt-5 max-w-[22ch] text-3xl font-bold leading-tight tracking-tight md:text-5xl">{d.faq.heading}</h2>
      <div className="mt-10 max-w-[820px]">{d.faq.items.map(item => <details key={item.q} className="border-t border-foreground/30 last:border-b"><summary className="flex min-h-14 cursor-pointer items-center py-4 text-lg font-semibold">{item.q}</summary><p className="max-w-[60ch] pb-4 leading-relaxed text-muted-foreground">{item.a}</p></details>)}</div>
    </div></section>
    <section className="py-16 md:py-24" aria-labelledby={`${d.id}-brief-heading`}><div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]`}>
      <div>
        <p className="ux-eyebrow">Pirmas žingsnis</p>
        <h2 id={`${d.id}-brief-heading`} className="mt-5 max-w-[14ch] text-3xl font-bold leading-tight tracking-tight md:text-5xl">Trys klausimai prieš pokalbį.</h2>
        <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-muted-foreground">Atsakykite trumpai, o mes paruošime užklausą. Likusį išsiaiškinsime pokalbyje.</p>
      </div>
      <form onSubmit={submit} className="ux-panel space-y-5 bg-background p-6 md:p-8" action="/kontaktai/" method="get">
        <input type="hidden" name="paslauga" value={d.service} />
        {d.questions.map((q, i) => <label key={q.label} className="block font-medium" htmlFor={`${d.id}-${i}`}>{q.label}
          {q.long ? <textarea id={`${d.id}-${i}`} name={`${d.id}-${i}`} rows={3} maxLength={800} className={briefField} placeholder={q.placeholder} />
            : q.options ? <select id={`${d.id}-${i}`} name={`${d.id}-${i}`} defaultValue="" className={briefField}><option value="">Pasirinkite</option>{q.options.map(option => <option key={option}>{option}</option>)}</select>
            : <input id={`${d.id}-${i}`} name={`${d.id}-${i}`} type="text" maxLength={200} className={briefField} placeholder={q.placeholder} />}
        </label>)}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <button type="submit" className="inline-flex min-h-12 items-center gap-3 rounded-md bg-foreground px-5 py-3 font-semibold text-white">Tęsti į užklausą<ArrowRight className="size-4" aria-hidden="true" /></button>
          {bookingUrl && <a href={bookingUrl} target="_blank" rel="noopener" className="inline-flex min-h-12 items-center gap-3 rounded-md border border-foreground/40 px-5 py-3 font-semibold">Rezervuoti 30 min skambutį</a>}
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">Atsakymai nesiunčiami, kol nepaspausite „Siųsti“ kitame žingsnyje. Slaptažodžių ir slaptų duomenų nerašykite.</p>
      </form>
    </div></section>
  </>
}
