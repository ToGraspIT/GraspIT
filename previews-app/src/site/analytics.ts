import { useSyncExternalStore } from "react"

import { analyticsId } from "./settings"

// Google Analytics 4. Nothing loads until VITE_GA_ID is set in the build AND the visitor agrees. Without the id the site
// behaves as before: no statistics and only an information notice.
const key = "tograspit-slapukai"
const changed = "tograspit-slapukai-changed"
type Choice = "all" | "necessary"
type Values = Record<string, string>
declare global { interface Window { dataLayer?: unknown[] } }

const read = () => { try { return localStorage.getItem(key) } catch { return null } }
const subscribe = (notify: () => void) => {
  window.addEventListener(changed, notify)
  window.addEventListener("storage", notify)
  return () => { window.removeEventListener(changed, notify); window.removeEventListener("storage", notify) }
}
// "1" was written by the older notice, which asked for no choice: with statistics switched on it has to ask once more.
const answered = () => { const value = read(); return analyticsId ? value === "all" || value === "necessary" : value !== null }
/** The server snapshot says "answered", so prerendered pages carry no notice and hydration matches. */
export const useAnswered = () => useSyncExternalStore(subscribe, answered, () => true)

const allowed = () => Boolean(analyticsId) && read() === "all"
let loaded = false
// gtag.js reads `arguments` objects from the queue, not arrays.
// eslint-disable-next-line prefer-rest-params
const gtag: (...values: unknown[]) => void = function () { (window.dataLayer ??= []).push(arguments) }

function load() {
  if (loaded || !allowed()) return
  loaded = true
  gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" })
  gtag("js", new Date())
  gtag("config", analyticsId, { allow_google_signals: false, allow_ad_personalization_signals: false })
  const script = document.createElement("script")
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${analyticsId}`
  document.head.append(script)
}

export function track(name: string, values: Values = {}) {
  if (loaded && allowed()) gtag("event", name, values)
}

export function choose(choice: Choice) {
  try { localStorage.setItem(key, choice) } catch { /* storage blocked: the notice shows again next visit */ }
  if (choice === "necessary" && loaded) {
    // Taking consent back: remove what Google Analytics stored and start clean.
    for (const name of document.cookie.split(";").map(part => part.split("=")[0].trim()).filter(part => part.startsWith("_ga"))) {
      for (const domain of ["", `;domain=${location.hostname}`, `;domain=.${location.hostname}`]) document.cookie = `${name}=;path=/;max-age=0${domain}`
    }
    location.reload()
    return
  }
  window.dispatchEvent(new Event(changed))
  load()
}

/** One listener for the whole site: which service or package people choose, and every way they contact us. */
export function startAnalytics() {
  if (!analyticsId) return () => {}
  load()
  const onClick = (event: MouseEvent) => {
    const link = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null
    if (!link) return
    if (link.protocol === "tel:" || link.protocol === "mailto:") return track("contact", { method: link.protocol === "tel:" ? "telefonas" : "el_pastas" })
    if (link.origin !== location.origin) return
    const query = new URLSearchParams(link.search)
    const pack = query.get("paketas")
    const service = query.get("paslauga")
    if (link.pathname.startsWith("/kontaktai")) track("choose_service", { service: service ?? "nenurodyta", package: pack ?? "nenurodyta", from_page: location.pathname })
  }
  document.addEventListener("click", onClick)
  return () => document.removeEventListener("click", onClick)
}
