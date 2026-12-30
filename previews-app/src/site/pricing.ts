// Final price list: ~/Projects/foreman/plans/graspit-pricing.md (2026-12-06). Change prices there first, then here.
// Chatbot launch price. It is a real offer: after the last day the site itself shows the next price.
// To prolong or end it, change the dates here; never show a "former" price that was not charged.
const botOfferActive = Date.now() < Date.parse("2027-02-01T00:00:00+02:00")
export const botOffer = { active: botOfferActive, until: "sausio 31 d.", nextFrom: "vasario 1 d.", nextPrice: "€450" } as const
export const prices = { website: "€350", business: "€450", shop: "€700", chatbot: botOfferActive ? "€250" : botOffer.nextPrice, chatbotMonthly: "€50" } as const

// Monthly plans, from the same price list. Shown on service pages and on /pristatymas.
export const monthlyPlans = [
  { name: "Pokalbių boto priežiūra", price: "€50 per mėnesį", text: "Serveris, DI naudojimas iki sutartos ribos, veikimo stebėjimas ir pagalba keičiant informaciją.", href: "/paslaugos/ai-asistentas" },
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
