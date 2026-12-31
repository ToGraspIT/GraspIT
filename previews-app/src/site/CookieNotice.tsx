import { useEffect } from "react"

import { choose, startAnalytics, useAnswered } from "./analytics"
import { analyticsId } from "./settings"

const button = "inline-flex min-h-11 cursor-pointer items-center rounded-md border border-foreground px-5 font-semibold"

// First visit. Without statistics the site sets only security cookies, so the notice informs and asks for no choice.
// With statistics (VITE_GA_ID) it asks: both answers are equally easy to press and nothing loads before "Sutinku".
export function CookieNotice({ path }: { path: string }) {
  const answered = useAnswered()
  const visible = !answered && path !== "/slapukai" && path !== "/privatumo-politika"
  useEffect(() => startAnalytics(), [])
  useEffect(() => {
    document.documentElement.toggleAttribute("data-cookie-notice", visible)
    return () => document.documentElement.removeAttribute("data-cookie-notice")
  }, [visible])
  if (!visible) return null
  return <section aria-label="Slapukų pranešimas" className="cookie-notice fixed inset-x-3 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] z-40 rounded-lg border border-foreground bg-background p-4 shadow-[0_18px_40px_-20px_rgb(16_55_43/.5)] md:inset-x-auto md:bottom-6 md:left-6 md:w-[26rem] md:p-5">
    <p className="font-semibold">Slapukai</p>
    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{analyticsId
      ? "Norime matyti, kurie puslapiai naudingi. Jei sutiksite, „Google Analytics“ įrašys statistikos slapukus. Reklamos slapukų nėra."
      : "Naudojame tik saugumo ir techninius slapukus. Jie padeda apsaugoti svetainę nuo robotų. Reklamos ir statistikos slapukų nėra."}</p>
    <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
      {analyticsId ? <>
        <button type="button" onClick={() => choose("all")} className={button}>Sutinku</button>
        <button type="button" onClick={() => choose("necessary")} className={button}>Nesutinku</button>
      </> : <button type="button" onClick={() => choose("necessary")} className="inline-flex min-h-11 cursor-pointer items-center rounded-md bg-foreground px-6 font-semibold" style={{ color: "var(--background)" }}>Gerai</button>}
      <a href="/slapukai/" className="inline-flex min-h-11 items-center px-2 text-sm font-semibold underline underline-offset-4">Plačiau</a>
    </div>
  </section>
}
