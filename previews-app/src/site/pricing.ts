// Final price list: ~/Projects/foreman/plans/graspit-pricing.md (2026-12-06). Change prices there first, then here.
// Chatbot launch price. It is a real offer: after the last day the site itself shows the next price.
// To prolong or end it, change the dates here; never show a "former" price that was not charged.
const botOfferEnds = Date.parse("2027-02-01T00:00:00+02:00")
const botOfferActive = Date.now() < botOfferEnds
export const botOffer = { active: botOfferActive, ends: botOfferEnds, until: "sausio 31 d.", nextFrom: "vasario 1 d.", nextPrice: "€350", saving: "€100" } as const
export const prices = { website: "€350", business: "€450", shop: "€700", chatbot: botOfferActive ? "€250" : botOffer.nextPrice, chatbotMonthly: "€50", ads: "€300" } as const

// Packs: the price is counted from today's prices. The struck price is the sum of the regular prices: for the chatbot that is
// the announced price from botOffer.nextFrom, so wherever it is struck the page must also say from when it applies (regularNote).
const parts = {
  website: { id: "website", label: "Svetainė iki 4 puslapių", price: prices.website, regular: prices.website },
  chatbot: { id: "chatbot", label: "Pokalbių botas", price: prices.chatbot, regular: botOffer.nextPrice },
  ads: { id: "ads", label: "20 reklamų ir pirmas mėnuo", price: prices.ads, regular: prices.ads },
} as const
export const packs = [
  { name: "Svetainė + botas", off: 10, items: [parts.website, parts.chatbot] },
  { name: "Reklama + botas", off: 10, items: [parts.ads, parts.chatbot] },
  { name: "Svetainė + botas + reklama", off: 15, items: [parts.website, parts.chatbot, parts.ads] },
] as const
export function packTotals(pack: (typeof packs)[number]) {
  const sum = (key: "price" | "regular") => pack.items.reduce((total, item) => total + Number(item[key].slice(1)), 0)
  const before = sum("regular")
  const price = Math.round(sum("price") * (100 - pack.off) / 100)
  return { before: `€${before}`, price: `€${price}`, saving: `€${before - price}`, percent: Math.floor((before - price) / before * 100) }
}

export const regularNote = botOffer.active ? `nuo ${botOffer.nextFrom}` : ""

// Monthly plans, from the same price list. Shown on service pages and on /pristatymas.
export const monthlyPlans = [
  { name: "Pokalbių boto priežiūra", price: "€50 per mėnesį", text: "Viskas įskaičiuota: boto atsakymai pagal sutartą kiekį, serveris, stebėjimas, pakeitimai ir pagalba.", href: "/paslaugos/ai-asistentas" },
  { name: "Svetainės priežiūra", price: "€25 per mėnesį", text: "Atnaujinimai, atsarginės kopijos, veikimo stebėjimas ir iki 30 min. smulkių darbų.", href: "/paslaugos/seo-prieziura" },
  { name: "SEO ir priežiūra", price: "€149 per mėnesį", text: "Priežiūra ir nuolatinis SEO darbas. Ne trumpiau kaip 3 mėnesius.", href: "/paslaugos/seo-prieziura" },
  { name: "Saugumo priežiūra", price: "€29 per mėnesį", text: "Atnaujinimai, kasdienės atsarginės kopijos, veikimo stebėjimas ir pranešimas, jei kas nors negerai.", href: "/paslaugos/kibernetinis-saugumas" },
  { name: "Automatizacijų priežiūra", price: "€90 per mėnesį", text: "Stebėjimas, pataisymai ir smulkūs pakeitimai.", href: "/paslaugos/ai-agentai" },
  { name: "Programos priežiūra", price: "nuo €79 per mėnesį", text: "Pataisymai ir smulkūs pakeitimai veikiančioje programoje.", href: "/paslaugos/programos" },
] as const

export const pricingPackages = [
          {
            t: "Pradinė svetainė",
            p: prices.website,
            d: "Aiškus jūsų verslo pristatymas.",
            features: [
              "Iki 4 puslapių",
              "Pritaikymas telefonams ir planšetėms",
              "Orientacinis terminas – 7 dienos",
              "Kodo ir turinio perdavimas",
              "30 dienų pagalbos po paleidimo",
            ],
          },
          {
            t: "Verslo svetainė / el. parduotuvė",
            p: prices.shop,
            d: "Kai reikia daugiau turinio ar pardavimo internetu.",
            features: [
              "Puslapių skaičius pagal sutartą struktūrą",
              "Turinio valdymas",
              "El. parduotuvė pagal sutartą apimtį",
              "Orientacinis terminas – 14 dienų",
              "Kodo perdavimas ir 30 dienų pagalbos",
            ],
          },
        ]
