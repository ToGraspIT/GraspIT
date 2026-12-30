export const inquiryServices: Record<string, string> = { website: "Svetainė", shop: "El. parduotuvė", redesign: "Svetainės atnaujinimas", automation: "AI automatizacija", apps: "Programa", integrations: "Integracijos", seo: "SEO ir priežiūra", meta: "Facebook ir Instagram reklama", motion: "Judesio reklama", ads3d: "3D reklama", social: "Socialinių tinklų paketas", geo: "AI matomumas", chatbot: "AI pokalbių botas", analytics: "Duomenų analitika", bots: "Telegram ir Discord botai", security: "Kibernetinis saugumas" }
// Websites ask about content; every other service asks whether the task is already clear.
export const contentNeeds = ["website", "shop", "redesign"]
const preparationLabels: Record<string, string> = { all: "Turiu tekstus ir nuotraukas", some: "Turiu dalį turinio", none: "Turinio dar neturiu", clear: "Žinau konkrečią užduotį", several: "Turiu kelias idėjas", explore: "Noriu išsiaiškinti galimybes" }
const timingLabels: Record<string, string> = { soon: "Artimiausiomis savaitėmis", later: "Per kelis mėnesius", unsure: "Datos dar neturiu" }
export function completeInquiry(answers: string[]) {
  const [need, preparation, timing] = answers
  return Boolean(Object.hasOwn(inquiryServices, need) && (!contentNeeds.includes(need) ? ["clear", "several", "explore"] : ["all", "some", "none"]).includes(preparation) && Object.hasOwn(timingLabels, timing))
}
export function inquirySummary(answers: string[]) {
  const chatbotLabels: Record<string, string> = { clear: "Klientai rašo per „Messenger“", several: "Klientai rašo keliose vietose", explore: "Dar nežinau, kur reikia boto" }
  return [inquiryServices[answers[0]], (answers[0] === "chatbot" ? chatbotLabels : preparationLabels)[answers[1]], timingLabels[answers[2]]].filter(Boolean)
}
export function draftInquiry(answers: string[], context: { example?: string; package?: string } = {}) {
  if (!completeInquiry(answers)) return ""
  const [need, preparation, timing] = answers
  const opening: Record<string, string> = {
    website: "Sveiki, norėčiau naujos svetainės savo verslui. Noriu, kad klientai matytų, ką darau, ir lengvai su manimi susisiektų.",
    shop: "Sveiki, norėčiau el. parduotuvės savo prekėms. Noriu patogaus prekių katalogo ir aiškaus pirkimo kelio. Norėčiau aptarti mokėjimo ir pristatymo galimybes.",
    redesign: "Sveiki, norėčiau atnaujinti turimą svetainę. Norėčiau kartu įvertinti jos dizainą, turinio išdėstymą bei patogumą naudotis telefonu ir sutarti, ką verta pakeisti.",
    automation: "Sveiki, norėčiau sumažinti pasikartojantį rankinį darbą. Norėčiau aptarti dabartinį procesą, naudojamus įrankius ir įvertinti, kuriuos veiksmus būtų galima automatizuoti.",
    apps: "Sveiki, norėčiau aptarti programą savo darbui. Dabar naudojame lenteles, laiškus ar užrašus ir norėčiau, kad viskas būtų vienoje vietoje.",
    integrations: "Sveiki, norėčiau aptarti integraciją tarp mūsų naudojamų sistemų, kad duomenų nereikėtų perrašyti ranka.",
    seo: "Sveiki, norėčiau aptarti svetainės SEO ir priežiūrą. Norėčiau sužinoti, ką verta pagerinti ir kaip tai prižiūrėti.",
    meta: "Sveiki, norėčiau aptarti „Facebook“ ir „Instagram“ reklamą savo verslui.",
    motion: "Sveiki, norėčiau aptarti judesio reklamos video savo verslui.",
    ads3d: "Sveiki, norėčiau aptarti 3D reklamą savo produktui.",
    social: "Sveiki, norėčiau aptarti socialinių tinklų paketą: trumpus video, kuriuos galėtume skelbti reguliariai.",
    geo: "Sveiki, norėčiau sužinoti, ar ChatGPT ir kiti AI asistentai mini mūsų verslą, ir ką verta pakeisti, kad būtume matomi.",
    chatbot: "Sveiki, norėčiau aptarti pokalbių botą, kuris atsakytų mano klientams ir paimtų jų telefono numerius.",
    analytics: "Sveiki, norėčiau aptarti duomenų analitiką: ataskaitų skydelį, kuriame svarbiausi skaičiai būtų vienoje vietoje.",
    bots: "Sveiki, norėčiau aptarti Telegram ar Discord botą savo darbui.",
    security: "Sveiki, norėčiau, kad patikrintumėte mūsų svetainės ir el. pašto saugumą ir pasakytumėte, ką sutvarkyti.",
  }
  const prep: Record<string, string> = {
    all: "Tekstus ir nuotraukas jau turiu. Norėčiau, kad įvertintumėte, ką galima panaudoti ir ką reikėtų pritaikyti.",
    some: "Dalį tekstų ir nuotraukų jau turiu. Norėčiau kartu susidaryti trūkstamo turinio sąrašą ir sutarti, kas jį paruoš.",
    none: "Tekstų ir nuotraukų dar neturiu. Norėčiau pagalbos susiplanuojant, kokio turinio reikės ir kaip jį paruošti.",
    clear: "Turiu konkrečią užduotį, kurios eigą galiu paaiškinti per pokalbį.",
    several: "Turiu kelias idėjas. Norėčiau pagalbos pasirenkant vieną užduotį, nuo kurios verta pradėti.",
    explore: "Konkretaus sprendimo dar nežinau. Norėčiau išsiaiškinti galimybes ir pradėti nuo aiškiai apibrėžtos užduoties.",
  }
  // The chatbot question asks where clients write, so its three answers read differently.
  if (need === "chatbot") Object.assign(prep, { clear: "Klientai dažniausiai rašo per „Messenger“.", several: "Klientai rašo keliose vietose, todėl norėčiau aptarti, nuo ko pradėti.", explore: "Dar nežinau, kur botas būtų naudingiausias. Norėčiau pasitarti." })
  const time: Record<string, string> = { soon: "Darbus norėčiau pradėti per artimiausias kelias savaites, jei turėtumėte galimybę.", later: "Darbus norėčiau pradėti per artimiausius kelis mėnesius.", unsure: "Konkrečios pradžios datos dar neturiu — kol kas noriu geriau suprasti galimybes." }
  return [opening[need], prep[preparation] + " " + time[timing], context.example ? `Dominantis darbų pavyzdys: ${context.example}.` : "", context.package ? `Dominantis paketas: ${context.package}.` : "", "Norėčiau sužinoti siūlomą darbų apimtį, preliminarią kainą ir terminą. Dėl detalių galime susitarti per pirmą pokalbį."].filter(Boolean).join("\n\n")
}
export function inquiryFromParams(params: URLSearchParams) {
  const service = params.get("paslauga") ?? ""
  const need = params.get("need") ?? Object.keys(inquiryServices).find(key => inquiryServices[key] === service) ?? ""
  const oldPreparation = params.get(!contentNeeds.includes(need) ? "procesas" : "turinys") ?? ""
  const preparation = params.get("preparation") ?? (!contentNeeds.includes(need)
    ? oldPreparation.includes("konkrečią") ? "clear" : oldPreparation.includes("kelias") ? "several" : oldPreparation ? "explore" : ""
    : oldPreparation.includes("dalį") ? "some" : /neturiu|Kol nieko/.test(oldPreparation) ? "none" : oldPreparation ? "all" : "")
  const oldTiming = params.get("terminas") ?? ""
  const timing = params.get("timing") ?? (/savait/.test(oldTiming) ? "soon" : /mėnes/.test(oldTiming) ? "later" : oldTiming ? "unsure" : "")
  const answers = [need, preparation, timing]
  return { answers: completeInquiry(answers) ? answers : Object.hasOwn(inquiryServices, need) ? [need] : [], service: Object.hasOwn(inquiryServices, need) ? inquiryServices[need] : "Dar nežinau", context: { example: params.get("pavyzdys")?.slice(0, 160), package: params.get("paketas")?.slice(0, 160) } }
}

export const briefKey = "tograspit-brief"
const briefOpenings: Record<string, string> = {
  Svetainė: "Sveiki, norėčiau aptarti svetainės kūrimą.",
  "El. parduotuvė": "Sveiki, norėčiau aptarti el. parduotuvės kūrimą.",
  "Svetainės atnaujinimas": "Sveiki, norėčiau aptarti svetainės atnaujinimą.",
  "AI automatizacija": "Sveiki, norėčiau aptarti automatizaciją.",
  Programa: "Sveiki, norėčiau aptarti programos kūrimą.",
  "SEO ir priežiūra": "Sveiki, norėčiau aptarti svetainės SEO ir priežiūrą.",
  Integracijos: "Sveiki, norėčiau aptarti sistemų integraciją.",
  "Facebook ir Instagram reklama": "Sveiki, norėčiau aptarti „Facebook“ ir „Instagram“ reklamą.",
  "Judesio reklama": "Sveiki, norėčiau aptarti judesio reklamos kūrimą.",
  "3D reklama": "Sveiki, norėčiau aptarti 3D reklamos kūrimą.",
  "Socialinių tinklų paketas": "Sveiki, norėčiau aptarti socialinių tinklų paketą.",
  "AI matomumas": "Sveiki, norėčiau aptarti savo verslo matomumą AI asistentų atsakymuose.",
  "AI pokalbių botas": "Sveiki, norėčiau aptarti pokalbių botą savo klientams.",
  "Duomenų analitika": "Sveiki, norėčiau aptarti duomenų analitiką ir ataskaitas.",
  "Telegram ir Discord botai": "Sveiki, norėčiau aptarti boto kūrimą.",
  "Kibernetinis saugumas": "Sveiki, norėčiau aptarti svetainės ir el. pašto saugumo patikrą.",
}
// Answers from a service page, kept in sessionStorage so free text never goes into the URL.
export function briefText(raw: string | null, service: string) {
  let saved: { service?: unknown; answers?: unknown } | null
  try { saved = JSON.parse(raw ?? "null") } catch { return "" }
  if (!Object.hasOwn(briefOpenings, service) || saved?.service !== service || !Array.isArray(saved.answers)) return ""
  const lines = saved.answers.map(item => {
    const [line, answer] = Array.isArray(item) ? item : []
    const text = String(answer ?? "").trim().slice(0, 800)
    return text ? `${String(line)} ${text}` : ""
  }).filter(Boolean)
  return lines.length ? [briefOpenings[service], ...lines].join("\n") : ""
}
