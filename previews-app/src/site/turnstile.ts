type Turnstile = {
  render: (container: HTMLElement, options: Record<string, string>) => string
  getResponse: (widgetId: string) => string | undefined
  reset: (widgetId: string) => void
  remove: (widgetId: string) => void
}
declare global { interface Window { turnstile?: Turnstile } }

let loading: Promise<Turnstile> | undefined
// Loaded only when the contact form is shown, so other pages never contact this service.
export function loadTurnstile() {
  loading ??= new Promise<Turnstile>((resolve, reject) => {
    const script = document.createElement("script")
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
    script.onload = () => window.turnstile ? resolve(window.turnstile) : reject(new Error("Turnstile unavailable"))
    script.onerror = () => { loading = undefined; script.remove(); reject(new Error("Turnstile blocked")) }
    document.head.append(script)
  })
  return loading
}
