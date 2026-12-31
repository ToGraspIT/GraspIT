import { useEffect, useRef } from "react"
import { ChevronDown } from "lucide-react"

import { readingNavigation } from "./content"

// Desktop menu: the pages for reading sit behind one quiet button, so the selling pages stand alone in the bar.
// <details> keeps the links in the page and working without JavaScript; the script only closes it.
export function MoreMenu({ path }: { path: string }) {
  const box = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    const outside = (event: Event) => { if (box.current?.open && !box.current.contains(event.target as Node)) box.current.open = false }
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !box.current?.open) return
      box.current.open = false
      box.current.querySelector("summary")?.focus()
    }
    document.addEventListener("pointerdown", outside)
    document.addEventListener("focusin", outside)
    document.addEventListener("keydown", escape)
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("focusin", outside); document.removeEventListener("keydown", escape) }
  }, [])
  const here = (href: string) => path === href || path.startsWith(`${href}/`)
  return <details ref={box} className="group relative">
    <summary className={`flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-sm font-medium [&::-webkit-details-marker]:hidden ${readingNavigation.some(([href]) => here(href)) ? "underline decoration-2 underline-offset-[10px]" : ""}`}>Daugiau<ChevronDown className="size-4 group-open:rotate-180 motion-safe:transition-transform" aria-hidden="true" /></summary>
    <ul className="absolute top-full right-0 mt-2 min-w-56 rounded-[10px] border border-foreground/30 bg-background p-2 shadow-lg">{readingNavigation.map(([href, text]) => <li key={href}><a href={`${href}/`} aria-current={here(href) ? "page" : undefined} className="flex min-h-11 items-center rounded-md px-4 text-base font-medium hover:bg-secondary aria-[current=page]:bg-secondary">{text}</a></li>)}</ul>
  </details>
}
