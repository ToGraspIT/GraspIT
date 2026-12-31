const env = (import.meta as ImportMeta & { env: Record<string, string | undefined> }).env
// Public address chosen by Nojus on 31 December 2026.
const email = (env.VITE_CONTACT_EMAIL ?? "tograsp.it@gmail.com").trim()
const phone = (env.VITE_CONTACT_PHONE ?? "").trim()
const booking = (env.VITE_BOOKING_URL ?? "").trim()
export const bookingUrl = /^https:\/\/\S+$/.test(booking) ? booking : ""
export const contact = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : "",
  phone: /^\+?[\d ()-]{7,}$/.test(phone) ? phone : "",
}
// Until a real number is configured the contact page shows a clearly labelled example number, still wired as a tap-to-call link.
export const phoneLabel = contact.phone || "+370 000 00000"
export const phoneHref = `tel:${phoneLabel.replace(/[\s()-]/g, "")}`
// Public profiles: shown in the footer and listed as sameAs in the Organization schema.
export const social = { instagram: "https://www.instagram.com/tograspit/", tiktok: "https://www.tiktok.com/@tograspit" }
// One calm primary action everywhere. Wording invites a conversation; it makes no promise beyond what the FAQ and process pages already state.
export const siteCopy = {
  cta: "Aptarkime jūsų projektą",
  ctaShort: "Aptarkime projektą",
  call: "Paskambinkite",
  write: "Arba parašykite",
  note: "Fiksuotą pasiūlymą atsiųsime per 24 val. po pirmo pokalbio.",
}
