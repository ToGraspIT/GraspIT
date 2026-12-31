import { analyticsId } from "./settings"
import { contact } from "./settings"

// The controller's own details are not filled in yet, so their section is hidden (`hidden: true`).
// When the sole proprietorship is registered: replace the three [ĮRAŠYTI] values and remove `hidden` from that section.
export const legal = {
  company: "[ĮRAŠYTI: individualios veiklos pavadinimas]",
  code: "[ĮRAŠYTI: veiklos kodas]",
  address: "[ĮRAŠYTI: buveinės adresas]",
  email: contact.email || "[ĮRAŠYTI: el. paštas duomenų klausimams]",
  updated: "2026-12-22",
}

export type LegalSection = {
  h: string
  p?: string[]
  list?: string[]
  cards?: { title: string; rows: [label: string, value: string][] }[]
  link?: { text: string; href: string }
  // Kept in the file but not shown on the page.
  hidden?: boolean
}
export type LegalDoc = { sections: LegalSection[] }

export const documents: Record<"privacy" | "cookies", LegalDoc> = {
  privacy: {
    sections: [
      {
        h: "Kas tvarko jūsų duomenis",
        hidden: true,
        p: [
          `Duomenų valdytojas: ${legal.company}, kodas ${legal.code}, buveinė ${legal.address}.`,
          `Klausimus apie duomenis rašykite el. paštu ${legal.email}. Šioje politikoje „BDAR“ reiškia Reglamentą (ES) 2016/679.`,
        ],
      },
      {
        h: "Kokius duomenis tvarkome ir kodėl",
        cards: [
          {
            title: "Užklausa per svetainės formą",
            rows: [
              ["Duomenys", "Vardas, el. paštas, pasirinkta paslauga ir projekto aprašymas. Neprivaloma: biudžetas, dabartinės svetainės adresas ir papildoma informacija."],
              ["Tikslas", "Atsakyti į jūsų užklausą ir, jei norite, parengti pasiūlymą."],
              ["Teisinis pagrindas", "Veiksmai jūsų prašymu prieš sudarant sutartį (BDAR 6 str. 1 d. b p.)."],
              ["Saugojimo laikas", "12 mėnesių nuo paskutinio susirašinėjimo, jei sutartis nesudaroma. Po to ištriname."],
            ],
          },
          {
            title: "Susirašinėjimas el. paštu ar telefonu",
            rows: [
              ["Duomenys", "Vardas, kontaktai ir tai, ką mums parašote ar pasakote."],
              ["Tikslas", "Aptarti jūsų projektą ir atsakyti į klausimus."],
              ["Teisinis pagrindas", "Veiksmai jūsų prašymu prieš sudarant sutartį (BDAR 6 str. 1 d. b p.)."],
              ["Saugojimo laikas", "12 mėnesių nuo paskutinio susirašinėjimo, jei sutartis nesudaroma."],
            ],
          },
          {
            title: "Sutarties vykdymas ir apskaita",
            rows: [
              ["Duomenys", "Rekvizitai, užsakymo ir sąskaitų duomenys."],
              ["Tikslas", "Atlikti sutartus darbus, išrašyti sąskaitas ir vesti apskaitą."],
              ["Teisinis pagrindas", "Sutarties vykdymas (BDAR 6 str. 1 d. b p.) ir teisinė prievolė vesti apskaitą (BDAR 6 str. 1 d. c p.)."],
              ["Saugojimo laikas", "Sutarties galiojimo laiką, o apskaitos dokumentus – teisės aktų nustatytais terminais."],
            ],
          },
          {
            title: "Svetainės ir formos apsauga",
            rows: [
              ["Duomenys", "Lankantis svetainėje Cloudflare robotų patikra tvarko IP adresą, naršyklės ir ryšio techninius duomenis ir tai, kaip naudojamasi puslapiu, ir įrašo saugumo slapuką. Pateikiant formą – IP adresas ir bandymų ją pateikti skaičius. Atvėrus užklausos formą, „Cloudflare Turnstile“ patikra tvarko IP adresą, naršyklės ir ryšio techninius duomenis ir svetainės adresą. Techninius žurnalus gali rinkti svetainės talpinimo tiekėjas Cloudflare. Iš jų matome bendrus skaičius, pavyzdžiui, užklausų ir klaidų kiekį."],
              ["Tikslas", "Atpažinti robotus, apsaugoti svetainę ir formą nuo šlamšto ir piktnaudžiavimo, užtikrinti svetainės veikimą."],
              ["Teisinis pagrindas", "Teisėtas interesas – saugi svetainė ir forma be šlamšto (BDAR 6 str. 1 d. f p.)."],
              ["Saugojimo laikas", `Formos apsaugai IP adresas laikomas serverio atmintyje apie minutę ir nėra įrašomas į failus ar duomenų bazę. Techniniai žurnalai: kiek reikia saugumui ir svetainės veikimui, pagal Cloudflare sąlygas. Slapukų galiojimas nurodytas slapukų puslapyje.`],
            ],
          },
          {
            title: "Lankomumo statistika",
            rows: [
              ["Duomenys", "Aplankytas puslapis, iš kurios svetainės atėjote, šalis, įrenginio tipas, naršyklė, operacinė sistema ir puslapio įkėlimo greitis. Naudojame „Cloudflare Web Analytics“. Ji nenaudoja slapukų."],
              ["Kam taikoma", "Tik lankytojams ne iš Europos ekonominės erdvės, Jungtinės Karalystės ir Šveicarijos. Šių šalių lankytojams statistikos įrankis neįkeliamas."],
              ["Tikslas", "Suprasti, kurie puslapiai skaitomi ir ar jie greitai atsidaro."],
              ["Teisinis pagrindas", "Teisėtas interesas – gerinti svetainę (BDAR 6 str. 1 d. f p.)."],
              ["Saugojimo laikas", "Pagal Cloudflare sąlygas. Mes matome tik bendrus skaičius, ne atskirus žmones."],
            ],
          },
          ...(analyticsId ? [{
            title: "Statistika su jūsų sutikimu",
            rows: [
              ["Duomenys", "Aplankyti puslapiai, paspaustos paslaugos ir paketai, ar užklausa išsiųsta, apytikslė vieta, įrenginys, naršyklė ir iš kur atėjote. Naudojame „Google Analytics 4“. Formos teksto, vardo, el. pašto ir telefono jai nesiunčiame."],
              ["Kam taikoma", "Tik paspaudusiems „Sutinku“. Kitiems „Google Analytics“ neįkeliama."],
              ["Tikslas", "Suprasti, kurios paslaugos žmonėms įdomios ir kas svetainėje neaišku."],
              ["Teisinis pagrindas", "Jūsų sutikimas (BDAR 6 str. 1 d. a p.). Jį bet kada galite atšaukti slapukų puslapyje."],
              ["Saugojimo laikas", "Pagal „Google Analytics“ nustatymus. Slapukai galioja iki 2 metų."],
            ] as [string, string][],
          }] : []),
        ],
      },
      {
        h: "Ko nedarome",
        p: ["Nenaudojame reklamos ar socialinių tinklų sekimo įrankių, nesudarome jūsų profilio ir nepriimame automatizuotų sprendimų apie jus. Nesiunčiame naujienlaiškių ir neparduodame jūsų duomenų."],
      },
      {
        h: "Kas gauna jūsų duomenis",
        p: ["Šie tiekėjai duomenis tvarko mūsų vardu ir tik tiek, kiek reikia jų paslaugai teikti:"],
        list: [
          "Svetainės talpinimas, apsauga nuo robotų, lankomumo statistika, užklausos formos apsauga nuo šlamšto ir jos turinio pristatymas el. paštu: Cloudflare. Formos patikros duomenis Cloudflare taip pat naudoja kaip savarankiškas duomenų valdytojas savo robotų atpažinimui gerinti.",
          "El. pašto paslauga: Google (Gmail).",
          ...(analyticsId ? ["Statistika, jei su ja sutikote: Google („Google Analytics“). Duomenys gali būti perduodami į JAV."] : []),
          "Domeno, apskaitos ir kiti pagalbiniai paslaugų teikėjai, jei jų prireikia ir tik tiek, kiek reikia jų paslaugai teikti. Apie tai pasakysime iš anksto, kai aptarsime jūsų projektą.",
          "Valstybės institucijos, kai to reikalauja teisės aktai.",
        ],
      },
      {
        h: "Duomenų perdavimas už Europos ekonominės erdvės ribų",
        p: [
          "Cloudflare ir Google yra JAV bendrovės, todėl jūsų užklausos turinys ir IP adresas gali būti perduodami į JAV.",
          "Perdavimo pagrindas: Europos Komisijos sprendimas dėl tinkamumo, susijęs su ES ir JAV duomenų privatumo programa (Įgyvendinimo sprendimas (ES) 2023/1795). Pagal šių tiekėjų skelbiamą informaciją, jie yra sertifikuoti pagal šią programą. Cloudflare savo duomenų tvarkymo sutartyje papildomai nurodo standartines sutarčių sąlygas (Įgyvendinimo sprendimas (ES) 2021/914), kurios taikomos, jei programa nustotų galioti.",
          `Informaciją apie šias apsaugos priemones ar jų kopiją galite gauti parašę ${legal.email}.`,
        ],
      },
      {
        h: "Jūsų teisės",
        p: ["Turite teisę:"],
        list: [
          "susipažinti su savo duomenimis ir gauti jų kopiją (BDAR 15 str.);",
          "reikalauti ištaisyti netikslius duomenis (BDAR 16 str.);",
          "reikalauti ištrinti duomenis (BDAR 17 str.);",
          "apriboti duomenų tvarkymą (BDAR 18 str.);",
          "gauti savo pateiktus duomenis įprastu formatu (BDAR 20 str.);",
          "nesutikti, kad duomenys būtų tvarkomi remiantis teisėtu interesu (BDAR 21 str.).",
        ],
      },
      {
        h: "Kaip pasinaudoti teisėmis ir pateikti skundą",
        p: [
          `Rašykite ${legal.email}. Prieš kreipdamiesi į instituciją, parašykite mums: dažniausiai klausimą išsprendžiame greičiau.`,
          "Manydami, kad jūsų duomenys tvarkomi neteisėtai, turite teisę pateikti skundą Valstybinei duomenų apsaugos inspekcijai (BDAR 77 str.): L. Sapiegos g. 17, Vilnius, ada@ada.lt, vdai.lrv.lt.",
        ],
      },
      {
        h: "Ar privalote pateikti duomenis",
        p: ["Formoje privalomi vardas, el. paštas ir projekto aprašymas. Be jų negalėtume jums atsakyti. Kiti laukai neprivalomi."],
      },
      {
        h: "Slapukai",
        p: [analyticsId ? "Saugumo ir techninius slapukus įrašo Cloudflare. „Google Analytics“ statistikos slapukai atsiranda tik jums sutikus. Reklamos slapukų nėra." : "Naudojame tik Cloudflare saugumo ir techninius slapukus. Reklamos ir statistikos slapukų nėra. Pirmą kartą atvėrus svetainę parodome trumpą pranešimą apie tai."],
        link: { text: "Apie slapukus ir naršyklės saugyklą", href: "/slapukai/" },
      },
      {
        h: "Politikos pakeitimai",
        p: [`Ši politika atnaujinta ${legal.updated}. Jei pradėsime naudoti kitus įrankius, pirmiausia atnaujinsime ją ir slapukų puslapį.`],
      },
    ],
  },
  cookies: {
    sections: [
      {
        h: "Trumpai",
        p: [analyticsId ? "Svetainė naudoja du Cloudflare slapukus: vieną apsaugai nuo robotų, kitą techninį. Jei sutinkate, „Google Analytics“ įrašo ir statistikos slapukus. Reklamos slapukų nėra. Pasirinkimą galite pakeisti šiame puslapyje." : "Svetainė naudoja du Cloudflare slapukus: vieną apsaugai nuo robotų, kitą techninį. Reklamos, statistikos ar socialinių tinklų slapukų nėra, todėl sutikimo ar atsisakymo pasirinkimo nerodome, tik trumpai informuojame."],
      },
      {
        h: "Slapukai",
        p: ["Juos įrašo Cloudflare, per kurią veikia svetainė."],
        cards: [
          ...(analyticsId ? [{
            title: "_ga ir _ga_…",
            rows: [
              ["Tikslas", "Suskaičiuoti apsilankymus ir atskirti naują lankytoją nuo grįžusio."],
              ["Kada atsiranda", "Tik paspaudus „Sutinku“."],
              ["Kiek laiko", "Iki 2 metų arba kol atšaukiate sutikimą."],
              ["Kam siunčiama", "Google."],
            ] as [string, string][],
          }] : []),
          {
            title: "cf_clearance",
            rows: [
              ["Tikslas", "Apsaugoti svetainę nuo robotų. Slapuke saugomas naršyklės patikros rezultatas."],
              ["Kada atsiranda", "Atvėrus svetainę, kai fone atliekama patikra."],
              ["Kiek laiko", "Iki 1 metų."],
              ["Kam siunčiama", "Cloudflare."],
            ],
          },
          {
            title: "__cf_ob",
            rows: [
              ["Tikslas", "Techninis Cloudflare slapukas. Atskiro jo aprašymo Cloudflare viešuose dokumentuose neradome. Mes jo nenaudojame."],
              ["Kada atsiranda", "Atvėrus svetainę."],
              ["Kiek laiko", "Kol uždarote naršyklę."],
              ["Kam siunčiama", "Cloudflare."],
            ],
          },
        ],
      },
      {
        h: "Įrašai naršyklės saugykloje",
        p: ["Tai ne slapukai."],
        cards: [
          {
            title: "_cfPre_tabId",
            rows: [
              ["Tikslas", "Jį sukuria ta pati Cloudflare robotų patikra."],
              ["Kada atsiranda", "Atvėrus svetainę."],
              ["Kiek laiko", "Kol uždarote naršyklės skirtuką."],
              ["Kam siunčiama", "Naudoja Cloudflare patikra."],
            ],
          },
          {
            title: "tograspit-brief",
            rows: [
              ["Tikslas", "Perkelti atsakymus iš paslaugos puslapio į užklausos formą, kad nereikėtų rašyti iš naujo."],
              ["Kada atsiranda", "Tik paspaudus „Tęsti į užklausą“ paslaugos puslapyje."],
              ["Kiek laiko", "Kol uždarote naršyklės skirtuką arba išsiunčiate užklausą."],
              ["Kam siunčiama", "Niekam. Įrašas lieka jūsų naršyklėje."],
            ],
          },
          {
            title: "tograspit-slapukai",
            rows: [
              ["Tikslas", "Atsiminti jūsų atsakymą į pranešimą apie slapukus, kad jo nerodytume kiekvieną kartą."],
              ["Kada atsiranda", "Paspaudus mygtuką pranešime."],
              ["Kiek laiko", "Kol patys išvalote naršyklės duomenis."],
              ["Kam siunčiama", "Niekam. Įrašas lieka jūsų naršyklėje."],
            ],
          },
        ],
      },
      {
        h: "Išorinės paslaugos",
        p: ["Šriftus talpiname patys, todėl dėl jų naršyklė nesikreipia į trečiųjų šalių serverius. Demonstracijos puslapiuose rodomi tos pačios svetainės failai.", "Visuose puslapiuose veikia Cloudflare robotų patikra. Ji vertina naršyklės techninius duomenis ir tai, kaip naudojamasi puslapiu.", "„Cloudflare Web Analytics“ skaičiuoja apsilankymus be slapukų. Lankytojams iš Europos ekonominės erdvės, Jungtinės Karalystės ir Šveicarijos ji neįkeliama.", "Atvėrus užklausos formą, naršyklė kreipiasi į „Cloudflare Turnstile“. Ši patikra saugo formą nuo šlamšto. Kituose puslapiuose jos nėra."],
      },
      {
        h: analyticsId ? "Kam sutikimo neprašome" : "Kodėl nereikia sutikimo",
        p: [
          "Elektroninių ryšių įstatymo 73 str. 4 d. ir Direktyvos 2002/58/EB 5 str. 3 d. reikalauja sutikimo, kai informacija įrenginyje saugoma ne dėl paslaugos, kurią naudotojas pats užsisako. Išimtis taikoma, kai tai būtina tokiai paslaugai teikti. Cloudflare slapukai skirti svetainės saugumui ir veikimui, o mūsų pačių įrašai – jūsų pradėtai užklausai užpildyti ir pranešimo pasirinkimui atsiminti, todėl sutikimo neprašome.",
        ],
      },
      {
        h: "Jei kas nors keisis",
        p: [analyticsId ? "Jei pradėsime naudoti kitus įrankius, pirmiausia atnaujinsime šį puslapį ir privatumo politiką. Slapukus visada galite ištrinti ar blokuoti naršyklės nustatymuose." : "Jei pradėsime naudoti statistikos ar reklamos slapukus arba matuoti lankytojus iš Europos ekonominės erdvės, pirmiausia parodysime pasirinkimą sutikti ar atsisakyti ir atnaujinsime šį puslapį bei privatumo politiką. Slapukus visada galite ištrinti ar blokuoti naršyklės nustatymuose."],
        link: { text: "Privatumo politika", href: "/privatumo-politika/" },
      },
    ],
  },
}
