import { designProposals } from "./otherWorks"

// Design proposals have no link: they were never published, and the page says so. Live sites are in WorkBrowser.
export function MoreWorks() {
  return <div className="grid gap-x-6 gap-y-10 md:grid-cols-2">
    {designProposals.map(work => <article key={work.name}>
      <img src={work.image} alt={`${work.name}: dizaino pasiūlymo pradinis puslapis`} width={1280} height={850} loading="lazy" decoding="async" className="aspect-[16/10] w-full rounded-[14px] border border-foreground/15 object-cover object-top" />
      <h3 className="mt-4 text-2xl font-bold tracking-tight">{work.name}</h3>
      <p className="mt-1 text-lg leading-snug">{work.type}</p>
    </article>)}
  </div>
}
