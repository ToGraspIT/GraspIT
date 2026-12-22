import type { IncomingMessage, ServerResponse } from "node:http"
import { serviceNames } from "../src/site/serviceNames.ts"

export type ContactConfig = { from?: string; to?: string; origin?: string; sitekey?: string; secret?: string }
export type ContactMail = { from: { email: string; name: string }; to: string; replyTo: string; subject: string; text: string }
// Quotes, brackets and separators are refused so an address can never carry a second recipient.
const emailPattern = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]+$/
const siteverifyUrl = "https://challenges.cloudflare.com/turnstile/v0/siteverify"
// Line breaks, invisible and text-direction characters could fake extra lines ("El. paštas: …") in the mail.
const hidden = /[\p{C}\p{Zl}\p{Zp}]/u
const hiddenInMessage = /[^\P{Cc}\n\r\t]|[\u202A-\u202E\u2066-\u2069]/gu
export function createContactHandler(rawConfig: ContactConfig, send?: (mail: ContactMail) => Promise<unknown>, siteverify: typeof fetch = (...args) => fetch(...args)) {
  // trim() also drops an invisible BOM that a value piped from PowerShell into a secret carries.
  const config = { from: rawConfig.from?.trim(), to: rawConfig.to?.trim(), origin: rawConfig.origin?.trim(), sitekey: rawConfig.sitekey?.trim(), secret: rawConfig.secret?.trim() }
  const { from, to, sitekey, secret } = config
  // Cloudflare Turnstile: the token must be unused, made by this form and on this site's own address.
  const isHuman = async (token: string, remoteip: string) => {
    if (!secret || !config.origin || !token || token.length > 2048) return false
    try {
      const response = await siteverify(siteverifyUrl, { method: "POST", body: new URLSearchParams({ secret, response: token, remoteip }), signal: AbortSignal.timeout(5000) })
      const result = await response.json() as { success?: boolean; action?: string; hostname?: string; "error-codes"?: string[] }
      if (response.ok && result.success === true && result.action === "contact" && result.hostname === new URL(config.origin).hostname) return true
      console.warn("Contact form check refused:", result["error-codes"]?.join(",") || `${result.action} ${result.hostname}`)
    } catch (error) { console.error("Contact form check failed:", (error as Error).name) }
    return false
  }
  const attempts = new Map<string, { count: number; until: number }>()
  return async (req: IncomingMessage & { body?: unknown }, res: ServerResponse) => {
    const json = (status: number, data: object) => { res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" }); res.end(JSON.stringify(data)) }
    if (req.method === "GET") return json(200, send && from && to && sitekey && secret ? { enabled: true, sitekey } : { enabled: false })
    if (req.method !== "POST") { res.setHeader("Allow", "GET, POST"); return json(405, { error: "Šis veiksmas negalimas." }) }
    const origin = req.headers.origin
    let sameOrigin = false
    try { sameOrigin = Boolean(origin && (new URL(origin).host === req.headers.host || new URL(origin).origin === config.origin)) } catch { /* Malformed origins are refused. */ }
    if (!sameOrigin) return json(403, { error: "Atnaujinkite puslapį ir bandykite dar kartą." })
    if (!send || !from || !to || !sitekey || !secret) return json(503, { error: "Užklausų siuntimas dar neprijungtas. Aprašymą galite išsisaugoti savo įrenginyje." })
    if (!req.headers["content-type"]?.startsWith("application/json")) return json(415, { error: "Netinkamas užklausos formatas." })
    if (Number(req.headers["content-length"] ?? 0) > 16384) return json(413, { error: "Aprašymas per ilgas." })
    const now = Date.now()
    for (const [key, value] of attempts) if (value.until <= now) attempts.delete(key)
    const address = String(req.headers["cf-connecting-ip"] ?? req.socket.remoteAddress ?? "local")
    const entry = attempts.get(address) ?? { count: 0, until: now + 60000 }
    if (entry.count >= 5 || (!attempts.has(address) && attempts.size >= 1000)) { res.setHeader("Retry-After", "60"); return json(429, { error: "Per daug bandymų. Palaukite minutę ir bandykite dar kartą." }) }
    entry.count++; attempts.set(address, entry)
    let body: unknown
    try {
      if (req.body !== undefined) body = req.body
      else {
        const chunks: Buffer[] = []
        let length = 0
        await new Promise<void>((resolve, reject) => {
          req.on("data", (chunk: Buffer) => { length += chunk.length; if (length <= 16384) chunks.push(chunk) })
          req.on("end", resolve); req.on("error", reject)
        })
        if (length > 16384) return json(413, { error: "Aprašymas per ilgas." })
        body = JSON.parse(Buffer.concat(chunks).toString("utf8"))
      }
    } catch { return json(400, { error: "Nepavyko perskaityti užklausos. Bandykite dar kartą." }) }
    if (!body || typeof body !== "object" || Array.isArray(body)) return json(400, { error: "Patikrinkite formos laukus." })
    const data = body as Record<string, unknown>
    const field = (key: string) => typeof data[key] === "string" ? data[key].trim() : ""
    if (field("website")) return json(400, { error: "Užklausos pateikti nepavyko." })
    const name = field("name"), email = field("email"), service = field("service"), budget = field("budget"), message = field("message").replace(hiddenInMessage, "")
    if (name.length < 2 || name.length > 100 || [name, email, budget].some(value => hidden.test(value)) || !emailPattern.test(email) || email.length > 200 || !(serviceNames as readonly string[]).includes(service) || budget.length > 100 || message.length < 10 || message.length > 3000) return json(400, { error: "Patikrinkite vardą, el. paštą ir projekto aprašymą (10–3000 simbolių)." })
    if (!await isHuman(field("token"), address)) return json(403, { error: "Nepavyko patvirtinti, kad užklausą siunčia žmogus. Jūsų įrašai liko formoje. Bandykite dar kartą." })
    try {
      await send({ from: { email: from, name: "ToGraspIT" }, to, replyTo: email, subject: `ToGraspIT užklausa: ${service}`, text: `Vardas: ${name}\nEl. paštas: ${email}\nPaslauga: ${service}\nBiudžetas: ${budget || "Nenurodytas"}\n\n${message}` })
      return json(200, { sent: true })
    } catch (error) {
      console.error("Contact form mail failed:", (error as { code?: string }).code ?? (error as Error).name)
      return json(502, { error: "Šiuo metu išsiųsti nepavyko. Jūsų įrašai liko formoje. Bandykite dar kartą arba išsisaugokite aprašymą." })
    }
  }
}

export const contactConfig = (): ContactConfig => ({ from: process.env.CONTACT_FROM, to: process.env.CONTACT_TO, origin: process.env.SITE_URL, sitekey: process.env.TURNSTILE_SITEKEY, secret: process.env.TURNSTILE_SECRET })
