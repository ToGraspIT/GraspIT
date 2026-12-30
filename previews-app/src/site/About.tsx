import { ArrowRight } from "lucide-react"
import { services } from "./content"
import { Media } from "./Media"
import { hasMedia } from "./mediaSlots"

const wrap = "mx-auto max-w-[1280px] px-5 md:px-8"
const eyebrow = "text-xs font-bold uppercase tracking-[.16em]"

// Why clients come to us, and the services that answer each need.
const needs: [title: string, text: string, hrefs: string[]][] = [
  ["Noriu greičiau atsakyti klientams.", "Pokalbių botas atsako pagal jūsų informaciją, paima numerį ir praneša, kam paskambinti.", ["ai-asistentas", "telegram-discord-botai"]],
  ["Noriu naujos svetainės.", "Sudėliojame puslapius ir meniu, parašome kodą, paleidžiame. Svetainės ir el. parduotuvės gerai atrodo ir telefone.", ["svetaines", "el-parduotuves"]],
  ["Noriu atnaujinti seną.", "Atnaujiname dizainą ir struktūrą, taip pat WordPress svetainių. Kas veikia, tą paliekame.", ["svetainiu-atnaujinimas", "seo-prieziura", "kibernetinis-saugumas", "ai-matomumas"]],
  ["Noriu, kad būtų mažiau rankinio darbo.", "Pasikartojančius darbus atiduodame programai. Pradedame nuo vieno konkretaus poreikio.", ["programos", "ai-agentai", "integracijos", "duomenu-analitika"]],
  ["Noriu, kad mane pastebėtų.", "Sukuriame trumpus video ir 3D vaizdus, kurie parodo jūsų produktą ar paslaugą socialiniuose tinkluose.", ["judesio-reklamos", "3d-reklamos", "socialiniu-tinklu-paketas"]],
]

export function About() {
  return <>
    <section className="bg-background py-12 md:py-20" aria-labelledby="team-heading">
      <div className={`${wrap} grid items-center gap-10 lg:grid-cols-12 lg:gap-16`}>
        <figure className="lg:col-span-5">
          <img src="/img/team/team-professional.webp" alt="Abu GetIT komandos nariai su kostiumais prie šviesios sienos" width={1086} height={1448} fetchPriority="high" className="mx-auto aspect-[3/4] w-full max-w-[420px] rounded-lg object-cover" />
          <figcaption className="mt-4 text-sm text-muted-foreground">Du žmonės. Viena komanda.</figcaption>
        </figure>
        <div className="lg:col-span-7">
          <p className={eyebrow}>01 / Susipažinkime</p>
          <h2 id="team-heading" className="mt-6 max-w-[18ch] text-[clamp(2.2rem,4.5vw,3.8rem)] font-bold leading-[1.06] tracking-tight">Už GetIT — mes dviese.</h2>
          <p className="mt-7 max-w-[48ch] text-xl leading-relaxed">Kuriame svetaines, el. parduotuves ir pokalbių botus. Atnaujiname senas svetaines ir padedame žmonėms jus rasti.</p>
          <p className="mt-5 max-w-[55ch] text-lg leading-relaxed text-muted-foreground">Dirbame dviese, todėl nieko nereikia aiškinti du kartus.</p>
          <a href="/darbai/" className="mt-7 inline-flex min-h-12 items-center gap-3 border-b border-current py-2 font-semibold">Pažiūrėti, prie ko dirbome<ArrowRight className="size-4" /></a>
        </div>
      </div>
    </section>
    {hasMedia("aboutVideo") && <section className="bg-background pb-12 md:pb-20" aria-label="Prisistatymo video"><div className={`${wrap} max-w-[960px]`}><Media id="aboutVideo" /></div></section>}
    <section className="bg-secondary py-16 md:py-20" aria-labelledby="members-heading">
      <div className={wrap}>
        <p className={eyebrow}>02 / Komandos nariai</p>
        <h2 id="members-heading" className="mt-5 text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight">Kas rūpinasi jūsų svetaine.</h2>
        <article className="mt-10 grid gap-8 border-t border-foreground/25 pt-8 lg:grid-cols-12 lg:gap-12">
          <header className="lg:col-span-4">
            <h3 className="text-4xl font-bold tracking-tight">Nojus</h3>
            <p className="mt-3 text-lg">Programavimas ir dizaino kryptis</p>
          </header>
          <div className="lg:col-span-8">
            <p className="max-w-[60ch] text-xl leading-relaxed">Programuoju ir ruošiu dizainus. Šriftai, tarpai, spalvos – čia mano. Jei kas atrodo ne taip, pastebiu pirmas.</p>
            <ul aria-label="Nojaus technologijos ir interesai" className="mt-6 flex flex-wrap gap-2">
              {["HTML / CSS", "JavaScript", "TypeScript", "React", "Web dizainas", "LLM"].map(skill => <li key={skill} className="rounded-full border border-foreground/25 px-4 py-2 text-sm">{skill}</li>)}
            </ul>
            <a href="/biblioteka/" className="mt-6 inline-flex min-h-12 items-center gap-3 border-b border-current py-2 font-semibold">Mano asmeninių projektų biblioteka<ArrowRight className="size-4" /></a>
          </div>
        </article>
        <article className="mt-10 grid gap-8 border-t border-foreground/25 pt-8 lg:grid-cols-12 lg:gap-12">
          <header className="lg:col-span-4">
            <h3 className="text-4xl font-bold tracking-tight">Nojus</h3>
            <p className="mt-3 text-lg">Techniniai sprendimai ir marketingas</p>
          </header>
          <div className="lg:col-span-8">
            <p className="max-w-[60ch] text-xl leading-relaxed">Tvarkau tai, ko nesimato: greitį, paiešką, adresus. Kad matoma dalis veiktų be trikdžių.</p>
            <ul aria-label="Antrojo Nojaus veiklos sritys ir interesai" className="mt-6 flex flex-wrap gap-2">
              {["Techniniai sprendimai", "Marketingas", "Sportas", "Sveikata"].map(interest => <li key={interest} className="rounded-full border border-foreground/25 px-4 py-2 text-sm">{interest}</li>)}
            </ul>
          </div>
        </article>
      </div>
    </section>
    <section className="bg-background py-16 md:py-20" aria-labelledby="skills-heading">
      <div className={wrap}>
        <p className={eyebrow}>03 / Ką darome</p>
        <h2 id="skills-heading" className="mt-5 text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight">Ko pas mus ateinama ieškoti.</h2>
        <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">Dažniausiai kreipiasi tie, kam reikia naujos svetainės arba kas nori atnaujinti seną. Galime padėti ir su kitais darbais.</p>
        <div className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {needs.map(([title, text, hrefs]) => <article key={title} className="border-t border-foreground/25 pt-5">
            <h3 className="text-2xl font-bold tracking-tight">{title}</h3>
            <p className="mt-4 max-w-[52ch] leading-relaxed text-muted-foreground">{text}</p>
            <ul className="mt-5">{services.filter(service => hrefs.includes(service.href.replace("/paslaugos/", ""))).map(service => <li key={service.href} className="border-t border-foreground/15">
              <a href={`${service.href}/`} className="flex min-h-12 items-center justify-between gap-4 py-2 font-semibold">{service.title}<ArrowRight aria-hidden="true" className="size-4 shrink-0" /></a>
            </li>)}</ul>
          </article>)}
        </div>
      </div>
    </section>
    <section className="bg-secondary py-16 md:py-20" aria-labelledby="principles-heading">
      <div className={wrap}>
        <p className={eyebrow}>04 / Bendradarbiavimas</p>
        <h2 id="principles-heading" className="mt-5 text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight">Ko galite tikėtis iš mūsų.</h2>
        <div className="mt-10 grid gap-x-12 md:grid-cols-2">
          {[
            ["Tiesioginio bendravimo", "Kalbatės su žmonėmis, kurie dirba prie projekto."],
            ["Sutartos darbų apimties", "Prieš pradėdami sutariame dėl apimties, kainos ir turinio."],
            ["Galimybės pateikti pastabas", "Kuriamą svetainę rodome darbo metu ir priimame pastabas."],
            ["Pagalbos po paleidimo", "Perduodame kodą ir turinį, o 30 dienų padedame."],
          ].map(([title, text]) => <article key={title} className="border-t border-foreground/25 py-6"><h3 className="text-xl font-bold">{title}</h3><p className="mt-3 max-w-[52ch] leading-relaxed text-muted-foreground">{text}</p></article>)}
        </div>
      </div>
    </section>
  </>
}
