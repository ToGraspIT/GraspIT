import { ArrowRight } from "lucide-react"

import { prices } from "./pricing"

const items = [
  { name: "Svetainė", from: true, price: prices.website, note: "iki 4 puslapių", href: "/paslaugos/svetaines/" },
  { name: "El. parduotuvė", from: true, price: prices.shop, note: "su turinio valdymu", href: "/paslaugos/el-parduotuves/" },
  { name: "Pokalbių botas", from: false, price: prices.chatbot, note: `ir ${prices.chatbotMonthly} per mėnesį`, href: "/paslaugos/ai-asistentas/" },
  { name: "20 reklamų", from: false, price: prices.ads, note: "su paleidimu", href: "/paslaugos/facebook-reklamos/" },
]

// The four prices people come for, readable before any paragraph. Everything else on /kainos follows below.
export function KeyPrices({ home = false }: { home?: boolean }) {
  return <>
    <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">{items.map(item => <li key={item.name} className="border-t border-foreground">
      <a href={item.href} className="group flex h-full items-end justify-between gap-4 py-5 sm:block sm:py-6">
        <span className="block">
          <span className="flex items-center gap-2 text-lg font-semibold underline-offset-4 group-hover:underline">{item.name}<ArrowRight className="size-4 shrink-0" aria-hidden="true" /></span>
          <span className="mt-1 block text-muted-foreground sm:hidden">{item.note}</span>
        </span>
        <span className="block shrink-0 sm:mt-5">
          <span className="block h-6 text-right text-muted-foreground sm:text-left">{item.from ? "nuo" : ""}</span>
          <span className="block text-[clamp(2.75rem,5.4vw,4.75rem)] leading-none font-bold tracking-[-.05em] tabular-nums">{item.price}</span>
        </span>
        <span className="mt-3 hidden text-muted-foreground sm:block">{item.note}</span>
      </a>
    </li>)}</ul>
    {!home && <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">Kitų paslaugų ir mėnesinių planų kainas rasite žemiau. Ten pat – kas skaičiuojama atskirai.</p>}
  </>
}
