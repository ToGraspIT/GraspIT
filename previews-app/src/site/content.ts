import type { MediaId } from "./mediaSlots.js"
import { botOffer, prices } from "./pricing.js"
import { posts } from "./posts.js"
// The pages that sell stand out in the menu; the pages for reading are quieter ("Daugiau" on a computer, small links on a phone).
export const mainNavigation = [
  ["/paslaugos", "Paslaugos"],
  ["/kainos", "Kainos"],
  ["/darbai", "Darbai"],
] as const
export const readingNavigation = [
  ["/biblioteka", "Biblioteka"],
  ["/procesas", "Procesas"],
  ["/blogas", "Blogas"],
  ["/apie-mus", "Apie mus"],
  ["/duk", "DUK"],
] as const
export const navigation = [...mainNavigation, ...readingNavigation] as const

export const pages: Record<
  string,
  { title: string; heading: string; intro: string; label: string }
> = {
  "/": {
    title: "Svetainės ir pokalbių botai verslui | GetIT",
    heading: "Svetainės ir pokalbių botai verslui.",
    intro:
      `Dviejų žmonių studija: svetainės, pokalbių botai ir reklama. Kainą pasakome prieš darbą. Svetainės nuo ${prices.website}, pokalbių botas – ${prices.chatbot} ir ${prices.chatbotMonthly} per mėnesį.`,
    label: "Svetainių studija Lietuvoje",
  },
  "/paslaugos": {
    title: "Pokalbių botai, svetainės, reklama ir programos | GetIT",
    heading: "Pasakykite problemą, parinksime paslaugą",
    intro:
      "Pokalbių botai, svetainės, reklama ir programos. Raskite situaciją, panašią į jūsų, ir pamatysite, ką gausite ir kaip pradedame.",
    label: "Paslaugos",
  },
  "/paslaugos/svetaines": {
    title: `Interneto svetainių kūrimas nuo ${prices.website} | GetIT`,
    heading: "Svetainė jūsų verslui",
    intro:
      `Kuriame verslo svetaines nuo ${prices.website}. Pradinę iki 4 puslapių svetainę paruošiame per 7 dienas pagal sutartą apimtį ir gavę reikalingą turinį.`,
    label: "Svetainių kūrimas",
  },
  "/paslaugos/el-parduotuves": {
    title: `Elektroninių parduotuvių kūrimas nuo ${prices.shop} | GetIT`,
    heading: "El. parduotuvių kūrimas",
    intro:
      `Kuriame el. parduotuves su turinio valdymu nuo ${prices.shop}. Katalogą, mokėjimus, pristatymą ir integracijas aptariame prieš fiksuodami kainą.`,
    label: "El. parduotuvių kūrimas",
  },
  "/paslaugos/ai-agentai": {
    title: "AI automatizacija verslui | GetIT",
    heading: "Darbo procesų automatizavimas",
    intro:
      "Automatizuojame laiškų ir darbo procesus pasitelkdami dirbtinį intelektą. Pradedame nuo vienos aiškios užduoties: pirmas automatizuotas procesas kainuoja €400.",
    label: "AI automatizacija",
  },
  "/paslaugos/programos": {
    title: "Programos ir vidaus sistemos verslui | GetIT",
    heading: "Programos ir vidaus sistemos",
    intro:
      "Kuriame programas kasdieniam darbui: užsakymų valdymą, rezervacijas, klientų portalą ar ataskaitas. Analizė ir prototipas – €300, pirma veikianti versija – nuo €2 500.",
    label: "Programos",
  },
  "/paslaugos/svetainiu-atnaujinimas": {
    title: "Svetainių dizaino atnaujinimas | GetIT",
    heading: "Svetainių atnaujinimas",
    intro: "Atnaujiname esamų svetainių dizainą, struktūrą ir pritaikymą telefonams. Kaina nuo €250: pirmiausia įvertiname dabartinę svetainę, tada suderiname darbų apimtį ir galutinę kainą.",
    label: "Svetainės dizaino atnaujinimas",
  },
  "/paslaugos/seo-prieziura": {
    title: "Svetainės SEO ir priežiūra | GetIT",
    heading: "SEO ir svetainės priežiūra",
    intro:
      "Po paleidimo svetainę verta prižiūrėti: stebėti indeksavimą, atnaujinti informaciją ir tvarkyti smulkius pakeitimus. Priežiūra – €25 per mėnesį, SEO ir priežiūra – €149 per mėnesį.",
    label: "SEO ir priežiūra",
  },
  "/paslaugos/integracijos": {
    title: "Integracijos ir dokumentų automatizavimas | GetIT",
    heading: "Integracijos ir dokumentų automatizavimas",
    intro:
      "Sujungiame jūsų naudojamas sistemas, kad duomenys ir dokumentai nereikalautų perrašymo ranka. Pradedame nuo vienos grandinės: viena integracija ar dokumento šablonas – nuo €490.",
    label: "Integracijos",
  },
  "/paslaugos/facebook-reklamos": {
    title: "Facebook ir Instagram reklama verslui | GetIT",
    heading: "Facebook ir Instagram reklama",
    intro:
      `Pirmiems klientams: 20 reklamų, paleidimas ir pirmas priežiūros mėnuo – ${prices.ads}. Parodome, kiek kainavo kiekviena.`,
    label: "Facebook ir Instagram reklama",
  },
  "/paslaugos/judesio-reklamos": {
    title: "Judesio reklamos socialiniams tinklams | GetIT",
    heading: "Judesio reklamos",
    intro:
      "Kuriame trumpus reklaminius video socialiniams tinklams: apie 15–30 sekundžių, 9:16 formatu, paruoštus skelbti. Vienas video – €100.",
    label: "Judesio reklamos",
  },
  "/paslaugos/3d-reklamos": {
    title: "3D reklamos ir produktų vaizdai | GetIT",
    heading: "3D reklamos",
    intro:
      "Sukuriame jūsų produkto 3D vaizdą arba trumpą video, kai paprastų nuotraukų nepakanka. 3D produkto vaizdas – nuo €150, trumpas 3D video – nuo €300.",
    label: "3D reklamos",
  },
  "/paslaugos/socialiniu-tinklu-paketas": {
    title: "Socialinių tinklų paketas: 4 trumpi video per savaitę | GetIT",
    heading: "Socialinių tinklų paketas",
    intro:
      "Keturi trumpi video per savaitę TikTok, Reels ar Facebook: paprastesni už €200 arba sudėtingesni už €300 per savaitę. Reklamos biudžetas mokamas atskirai.",
    label: "Socialinių tinklų paketas",
  },
  "/paslaugos/ai-matomumas": {
    title: "AI matomumas: ar ChatGPT mini jūsų verslą | GetIT",
    heading: "AI matomumas",
    intro:
      "Patikriname, ar ChatGPT, Perplexity ir kiti AI asistentai mini jūsų verslą, kai pirkėjas klausia apie jūsų sritį, ką jie siūlo vietoj jūsų ir ką verta pakeisti. Vienkartinė patikra – €150.",
    label: "AI matomumas",
  },
  "/paslaugos/ai-asistentas": {
    title: `Pokalbių botas verslui: ${prices.chatbot} + ${prices.chatbotMonthly}/mėn. | GetIT`,
    heading: "Pokalbių botas jūsų klientams",
    intro:
      `Botas atsako į klientų žinutes, kai jūs dirbate ar ilsitės: paaiškina, ką darote ir kiek tai kainuoja, paima telefono numerį ir praneša, kam paskambinti. Paruošimas – ${prices.chatbot}, priežiūra – ${prices.chatbotMonthly} per mėnesį.`,
    label: "Pokalbių botas",
  },
  "/paslaugos/duomenu-analitika": {
    title: "Duomenų analitika ir Power BI ataskaitos | GetIT",
    heading: "Duomenų analitika",
    intro:
      "Sujungiame duomenis iš parduotuvės, lentelių ir kitų sistemų į vieną ataskaitų skydelį, kuris atsinaujina pats. Vienas skydelis iki 3 duomenų šaltinių – nuo €400.",
    label: "Duomenų analitika",
  },
  "/paslaugos/telegram-discord-botai": {
    title: "Telegram ir Discord botai verslui | GetIT",
    heading: "Telegram ir Discord botai",
    intro:
      "Kuriame botus, kurie praneša apie naujus užsakymus, seka jums svarbius pokyčius ar padeda tvarkyti bendruomenę. Paprastas pranešimų botas – nuo €190.",
    label: "Telegram ir Discord botai",
  },
  "/kainos": {
    title: `Kainos: svetainės nuo ${prices.website}, el. parduotuvės nuo ${prices.shop} | GetIT`,
    heading: "Kas įskaičiuota į kainą, o kas ne",
    intro:
      `Pradinė svetainė nuo ${prices.website}, verslo svetainė su turinio valdymu nuo ${prices.business}, el. parduotuvė nuo ${prices.shop}, pokalbių botas – ${prices.chatbot} ir ${prices.chatbotMonthly} per mėnesį. Čia rasite ir kitų paslaugų bei mėnesinių planų kainas: ką jos apima ir kas skaičiuojama atskirai.`,
    label: "Kainos",
  },
  "/pokalbiu-boto-skydelis": {
    title: "Pokalbių boto skydelis: išbandykite patys | GetIT",
    heading: "Vienas skydelis visam botui.",
    intro: "Kam paskambinti, ką botas atsako ir kada galite atvykti. Viską keičiate patys, iš telefono arba kompiuterio.",
    label: "Boto skydelis",
  },
  "/pristatymas": {
    title: "GetIT pristatymas: kas esame, ką darome ir kiek kainuoja",
    heading: "GetIT trumpai.",
    intro:
      "IT studija: svetainės, pokalbių botai, reklama ir automatizacija verslui. Per kelias minutes pamatysite, kas esame, ką darome, kiek tai kainuoja, ką jau padarėme ir kaip vyksta darbas.",
    label: "Pristatymas",
  },
  "/paslaugos/kibernetinis-saugumas": {
    title: "Svetainės ir el. pašto saugumo patikra mažam verslui | GetIT",
    heading: "Kibernetinis saugumas",
    intro:
      "Patikriname, ar jūsų svetainę ir el. paštą lengva užpulti, ir parašome, ką sutvarkyti. Saugumo patikra – €200, saugumo priežiūra – €29 per mėnesį.",
    label: "Kibernetinis saugumas",
  },
  "/procesas": {
    title: "Kaip vyksta svetainės kūrimas: 5 etapai | GetIT",
    heading: "Nieko nepradedame, kol nepatvirtinate kainos.",
    intro:
      "Pasiūlymą gaunate antrame žingsnyje, o darbus pradedame, kai jį patvirtinate. Kūrimo metu matote peržiūrą ir rašote pastabas.",
    label: "Procesas",
  },
  "/apie-mus": {
    title: "GetIT komanda – apie mus ir mūsų darbus",
    heading: "Susipažinkite su GetIT komanda",
    intro:
      "Esame dviejų žmonių studija. Su jumis kalbasi tie patys žmonės, kurie planuoja, kuria ir paleidžia jūsų svetainę.",
    label: "Apie mus",
  },
  "/biblioteka": {
    title: "Asmeninių projektų biblioteka | GetIT",
    heading: "Idėjos, kurias norėjosi išbandyti.",
    intro: "Reklamų idėjos, asmeniniai Nojaus projektai ir eksperimentai: nuo optinės iliuzijos iki AI įrankių. Viskas prasidėjo nuo „o kas, jeigu…“",
    label: "Biblioteka",
  },
  "/darbai": {
    title: "Atlikti darbai – svetainės ir reklamos | GetIT",
    heading: "Atlikti darbai",
    intro: "Svetainės, reklamos ir pokalbių botas, kuriuos sukūrėme klientams. Atverkite, paspauskite ir pažiūrėkite patys.",
    label: "Darbai",
  },
  "/darbai/colorlisse": {
    title: "Colorlisse el. parduotuvė – projekto pristatymas | GetIT",
    heading: "Colorlisse. Produktas ir kelias iki užsakymo.",
    intro: "Profesionalios kirpėjų folijos pristatymas ir pardavimas internetu. Kam skirta svetainė, iš ko ji sudaryta ir kodėl padaryta taip.",
    label: "Colorlisse / El. parduotuvė",
  },
  "/darbai/kalvita": {
    title: "Kalvita paslaugų svetainė – projekto pristatymas | GetIT",
    heading: "Kalvita. Darbai, kurie pradeda pokalbį.",
    intro: "Kalvystės paslaugų ir atliktų darbų pristatymas. Kaip paslaugų informacija ir galerija veda iki susisiekimo.",
    label: "Kalvita / Paslaugų svetainė",
  },
  "/duk": {
    title: "DUK apie svetainių kūrimą, kainas ir priežiūrą | GetIT",
    heading: "Dažniausi klausimai",
    intro:
      "Kiek kainuoja svetainė, ko reikia pradžiai ir kas vyksta po paleidimo? Čia rasite atsakymus apie kūrimą, el. parduotuves, SEO ir priežiūrą.",
    label: "Dažniausiai užduodami klausimai",
  },
  "/blogas": {
    title: "Blogas apie svetaines, SEO ir AI paiešką verslui | GetIT",
    heading: "Patarimai, kaip būti randamam internete",
    intro:
      "Praktiški straipsniai apie svetainių kainas, techninį SEO, matomumą Google ir AI asistentų atsakymuose. Be reklamos biudžeto – su aiškiais žingsniais.",
    label: "Blogas",
  },
  "/privatumo-politika": {
    title: "Privatumo politika | GetIT",
    heading: "Privatumo politika",
    intro: "Kaip GetIT tvarko duomenis, kuriuos paliekate užklausos formoje ar parašę mums, kiek laiko juos saugo ir kokias teises turite.",
    label: "Privatumo politika",
  },
  "/slapukai": {
    title: "Slapukai ir panašios technologijos | GetIT",
    heading: "Slapukai",
    intro: "Naudojame tik saugumo ir techninius slapukus. Čia aprašome, ką svetainė išsaugo jūsų įrenginyje ir kodėl.",
    label: "Slapukai",
  },
  "/kontaktai": {
    title: "Aptarkime jūsų svetainę | GetIT kontaktai",
    heading: "Rašykite arba skambinkite",
    intro:
      "Pasirinkite, kaip jums patogiau: tiesiogiai arba per trumpą formą.",
    label: "Kontaktai",
  },
}

for (const post of posts) {
  pages[`/blogas/${post.slug}`] = {
    title: post.metaTitle,
    heading: post.title,
    intro: post.description,
    label: post.label,
  }
}

export type Service = { href: string; title: string; text: string; gets: string; price: string; number: string; group: string; media?: MediaId }
export const services: Service[] = [
  { href: "/paslaugos/ai-asistentas", title: "Pokalbių botas klientams", text: "Kai klientai rašo vakare ar savaitgalį, o atsakyti nėra kam.", gets: "Botą, kuris atsako pagal jūsų informaciją, paima telefono numerį ir į „Telegram“ praneša, kam paskambinti.", price: `${prices.chatbot} + ${prices.chatbotMonthly}/mėn.`, number: "12", group: "bots", media: "serviceChatbot" },
  { href: "/paslaugos/telegram-discord-botai", title: "Telegram ir Discord botai", text: "Kai norite žinoti iš karto, kai atsiranda užsakymas ar kažkas pasikeičia.", gets: "Veikiantį botą, kuris siunčia pranešimus, priima užsakymus arba seka pokyčius.", price: "nuo €190", number: "14", group: "bots", media: "serviceBots" },
  {
    href: "/paslaugos/svetaines",
    title: "Verslo svetainės",
    text: "Kai paslaugos ir kontaktai išbarstyti, o klientas turi jų ieškoti.",
    gets: "Veikiančią svetainę iki 4 puslapių, pritaikytą telefonui, ir visą jos kodą.",
    price: `nuo ${prices.website}`,
    number: "01",
    group: "websites",
    media: "serviceWebsites",
  },
  {
    href: "/paslaugos/el-parduotuves",
    title: "El. parduotuvės",
    text: "Kai norite prekiauti internetu ir patogiai valdyti turinį.",
    gets: "Parduotuvę su prekių katalogu ir pirkimo keliu, kurią galėsite patys papildyti.",
    price: `nuo ${prices.shop}`,
    number: "02",
    group: "websites",
    media: "serviceShop",
  },
  { href: "/paslaugos/svetainiu-atnaujinimas", title: "Svetainės dizaino atnaujinimas", text: "Kai svetainė yra, bet atrodo pasenusi arba nepatogi telefone.", gets: "Naują esamos svetainės dizainą ir struktūrą bei senų adresų nukreipimus.", price: "nuo €250", number: "03", group: "websites", media: "serviceRedesign" },
  { href: "/paslaugos/seo-prieziura", title: "SEO ir svetainės priežiūra", text: "Kai paleistos svetainės niekas neprižiūri ir nežinote, ką pagerinti.", gets: "Techninę svetainės patikrą ir sutartus atnaujinimus bei smulkius pakeitimus.", price: "nuo €25/mėn.", number: "04", group: "care", media: "serviceSeo" },
  { href: "/paslaugos/kibernetinis-saugumas", title: "Kibernetinis saugumas", text: "Kai nežinote, ar svetainę ir el. paštą lengva užpulti.", gets: "Svetainės ir el. pašto patikrą ir trumpą ataskaitą: kas gerai, kas pavojinga ir ką daryti pirmiausia.", price: "€200", number: "15", group: "care" },
  { href: "/paslaugos/ai-matomumas", title: "AI matomumas", text: "Kai klientai klausia ChatGPT, o jis jūsų nemini.", gets: "Ataskaitą, ar AI asistentai jus mini, ką siūlo vietoj jūsų ir ką verta pakeisti.", price: "€150", number: "11", group: "care", media: "serviceGeo" },
  { href: "/paslaugos/programos", title: "Programos ir vidaus sistemos", text: "Kai Excel, laiškai ir užrašai nebeužtenka kasdieniam darbui.", gets: "Pirmą veikiančią programos versiją, kurią galite išbandyti dar kuriant.", price: "nuo €2 500", number: "05", group: "apps", media: "serviceApps" },
  {
    href: "/paslaugos/ai-agentai",
    title: "AI automatizacija",
    text: "Kai pasikartojantys laiškai ar procesai atima per daug laiko.",
    gets: "Vieną veikiantį procesą, pavyzdžiui, parengtus atsakymų į laiškus juodraščius. Ten, kur sutariame, sprendimą patvirtinate jūs.",
    price: "nuo €400",
    number: "06",
    group: "apps",
    media: "serviceAutomation",
  },
  { href: "/paslaugos/integracijos", title: "Integracijos ir dokumentų automatizavimas", text: "Kai tie patys duomenys perrašomi ranka iš vienos sistemos į kitą.", gets: "Sujungtas jūsų naudojamas sistemas, kad duomenų ir dokumentų nebereikėtų perrašyti ranka.", price: "nuo €490", number: "07", group: "apps", media: "serviceIntegrations" },
  { href: "/paslaugos/duomenu-analitika", title: "Duomenų analitika", text: "Kai ataskaitą kas savaitę dėliojate ranka iš kelių failų.", gets: "Ataskaitų skydelį, kuriame svarbiausi skaičiai matomi vienoje vietoje ir atsinaujina patys.", price: "nuo €400", number: "13", group: "apps", media: "serviceAnalytics" },
  { href: "/paslaugos/facebook-reklamos", title: "Facebook ir Instagram reklama", text: "Kai norite, kad žmonės parašytų, o ne tik pamatytų.", gets: "Sukurtas, paleistas ir prižiūrimas reklamas bei aiškią ataskaitą, kiek kainavo kiekviena.", price: `${prices.ads} už 20 reklamų`, number: "16", group: "ads" },
  { href: "/paslaugos/judesio-reklamos", title: "Judesio reklamos", text: "Kai norite trumpo video, kuris sustabdo žmogų socialiniuose tinkluose.", gets: "Trumpą reklaminį video, apie 15–30 sekundžių, 9:16 formatu, paruoštą skelbti.", price: "€100", number: "08", group: "ads" },
  { href: "/paslaugos/3d-reklamos", title: "3D reklamos", text: "Kai produktas turi atrodyti ryškiai, o paprastų nuotraukų nepakanka.", gets: "Jūsų produkto 3D vaizdą arba trumpą video, sukurtą kompiuteriu.", price: "nuo €150", number: "09", group: "ads" },
  { href: "/paslaugos/socialiniu-tinklu-paketas", title: "Socialinių tinklų paketas", text: "Kai norite reguliariai skelbti TikTok, Reels ar Facebook ir neturite laiko kurti.", gets: "4 trumpus video per savaitę. Du paketai: paprastesni arba sudėtingesni įrašai.", price: "€200–€300 per savaitę", number: "10", group: "ads" },
]

// Cards on /paslaugos are shown in these five groups; `group` on each service picks its place.
export const serviceGroups = [
  { id: "bots", title: "Pokalbių botai", text: "Kad klientas gautų atsakymą iškart, o jūs žinotumėte, kam paskambinti." },
  { id: "websites", title: "Svetainės", text: "Kad klientas suprastų, ką darote, ir galėtų parašyti ar nusipirkti." },
  { id: "care", title: "Priežiūra ir matomumas", text: "Kai svetainę jau turite: kad ji būtų saugi, tvarkinga ir randama paieškoje." },
  { id: "apps", title: "Programos ir automatizacija", text: "Kai tą patį darbą darote ranka: laiškai, lentelės, užsakymai." },
  { id: "ads", title: "Reklama ir video", text: "Kad žmonės jus pamatytų socialiniuose tinkluose ir parašytų." },
] as const

export const faqGroups = [
  {
    id: "kaina",
    title: "Kaina ir susitarimas",
    items: [
      {
        q: "Kiek kainuoja interneto svetainės kūrimas?",
        a: `Pigiausia – ${prices.website}: svetainė iki 4 puslapių. Verslo svetainė su turinio valdymu – nuo ${prices.business}, el. parduotuvė – nuo ${prices.shop}. Brangina: daugiau puslapių, funkcijų ir sudėtingesnis dizainas. Tikslią sumą užrašome pasiūlyme prieš pradėdami darbą.`,
      },
      {
        q: "Kas įskaičiuota į svetainės kainą?",
        a: "Į pradinį paketą įeina: iki 4 puslapių, pritaikymas telefonams ir planšetėms, kodo ir turinio perdavimas, 30 dienų pagalba po paleidimo. Atskirai skaičiuojame domeną, talpinimą, tekstų rašymą ir mokamas integracijas. Konkrečius puslapius ir funkcijas surašome pasiūlyme.",
      },
      {
        q: "Ar kaina gali pasikeisti kūrimo metu?",
        a: "Sutartos apimties kaina nesikeičia. Keistis ji gali tik tada, kai prireikia naujų puslapių ar funkcijų: pirmiausia pasakome, kiek tai kainuos ir ar pasikeis terminas. Papildomų darbų be jūsų sutikimo nepradedame.",
      },
      {
        q: "Ar domenas ir talpinimas yra vienkartinės išlaidos?",
        a: "Ne. Domeną ir talpinimą reikia periodiškai pratęsti pagal pasirinkto tiekėjo sąlygas. Tai atskira nuo vienkartinės kūrimo kainos. Pasiūlyme išsiaiškiname, ką jau turite ir ko dar reikės.",
      },
      {
        q: "Kaip susitariama dėl apmokėjimo?",
        a: "Mokėjimo etapus ir terminus užrašome pasiūlyme prieš pradedant darbą. Vienodo avanso visiems projektams nenustatome. Prieš patvirtindami pasiūlymą matote visą kainą, mokėjimo sąlygas ir darbų apimtį.",
      },
    ],
  },
  {
    id: "kurimas",
    title: "Pasiruošimas ir kūrimas",
    items: [
      {
        q: "Kiek laiko trunka sukurti svetainę?",
        a: "Pradinė svetainė – orientaciniu terminu 7 dienos, didesnė svetainė ar el. parduotuvė – 14 dienų. Tikslų grafiką sutariame pasiūlyme. Jei vėluoja tekstai, nuotraukos ar jūsų pastabos, kartu pakoreguojame paleidimo datą.",
      },
      {
        q: "Ką reikia paruošti prieš svetainės kūrimą?",
        a: "Pradžiai pakanka papasakoti apie veiklą, klientus ir tai, ko tikitės iš svetainės. Pravers logotipas, paslaugų ar prekių sąrašas, turimi tekstai, nuotraukos ir svetainės, kurios jums patinka. Jei turite domeną ar seną svetainę, pasakykite per pirmą pokalbį.",
      },
      {
        q: "Kas paruošia svetainės tekstus ir nuotraukas?",
        a: "Tai sutariame prieš pradėdami. Jei tekstus ir nuotraukas turite, pritaikome juos naujai struktūrai. Jei dar ne, tekstų ar nuotraukų paruošimą įtraukiame į atskirą susitarimą su sava kaina. Nuotraukoms reikia teisių jas naudoti.",
      },
      {
        q: "Ar galėsiu matyti svetainę dar prieš paleidimą?",
        a: "Taip. Kūrimo metu gaunate privačią peržiūros nuorodą ir prieš paleidimą pateikiate pastabas. Kiek pakeitimų daroma ir kaip juos derinsime, sutariame projekto pradžioje.",
      },
      {
        q: "Ar svetainė bus pritaikyta mobiliesiems telefonams?",
        a: "Taip. Išdėstymą pritaikome telefonams, planšetėms ir kompiuteriams. Prieš paleidimą tikriname, ar tekstas skaitomas, ar veikia meniu ir pagrindiniai mygtukai skirtingo pločio ekranuose.",
      },
      {
        q: "Ar galite atnaujinti esamą svetainę?",
        a: "Taip. Pirmiausia pažiūrime į struktūrą, turinį ir techninę būklę. Tada sakome, ką verta palikti, ką perkurti ir kaip perkelti turinį. Jei keičiasi adresai, suplanuojame senų puslapių nukreipimus, kad lankytojai nepatektų į neveikiančias nuorodas.",
      },
    ],
  },
  {
    id: "parduotuve",
    title: "El. parduotuvės ir valdymas",
    items: [
      {
        q: "Kiek kainuoja sukurti el. parduotuvę?",
        a: `Nuo ${prices.shop}, su turinio valdymu. Brangina: didesnis katalogas, prekių variantai, daugiau mokėjimo ir pristatymo būdų, integracijos. Tai aptariame prieš pateikdami fiksuotos kainos pasiūlymą.`,
      },
      {
        q: "Ar galėsiu pats keisti svetainės turinį?",
        a: "Taip, jei turinio valdymas įtrauktas į apimtį. Iš anksto sutariame, ką norėsite redaguoti patys: tekstus, nuotraukas, prekes ar ką nors kita. Pradiniame pakete visų valdymo funkcijų nėra – kas įtraukta, parašome pasiūlyme.",
      },
      {
        q: "Ar galima prijungti mokėjimus ir pristatymą?",
        a: "Taip. Tai aptariame planuodami parduotuvę. Pasirinkimas priklauso nuo to, kur prekiaujate, su kuo dirbate ir ko reikia verslui. Mokėjimo operatorių, vežėjų ir kitų paslaugų sutartis bei mokesčius vertiname atskirai nuo parduotuvės kūrimo.",
      },
    ],
  },
  {
    id: "seo",
    title: "SEO ir svetainės turinys",
    items: [
      {
        q: "Ar nauja svetainė bus paruošta Google paieškai?",
        a: "Kuriant tvarkome puslapių struktūrą, adresus, antraštes ir aprašymus, pritaikymą telefonams ir tai, kad paieškos sistemos matytų turinį. Konkrečius darbus surašome pasiūlyme. Techninis paruošimas pozicijų negarantuoja.",
      },
      {
        q: "Ar garantuojate pirmą vietą Google?",
        a: "Ne. Pozicijas lemia konkurencija, turinio nauda, svetainės autoritetas ir daug kitų dalykų. Galime sutarti konkrečius techninius ir turinio darbus, bet ne pažadėti vietos, kurios nekontroliuojame.",
      },
      {
        q: "Kam reikalingas atskiras DUK puslapis?",
        a: "Lankytojas greitai randa atsakymus apie kainą, kūrimą ir priežiūrą. Aiškūs klausimai ir konkretūs atsakymai padeda ir paieškos sistemoms suprasti turinį. Struktūriniai duomenys gali aprašyti DUK, bet neužtikrina išplėstų paieškos rezultatų ar paminėjimo dirbtinio intelekto atsakymuose.",
      },
      {
        q: "Ar svetainei reikia nuolatinio SEO?",
        a: "Priklauso nuo tikslų ir konkurencijos. Po paleidimo verta stebėti indeksavimą, paieškos užklausas ir gaunamų užklausų skaičių, atnaujinti pasenusią informaciją ir pildyti naudingu turiniu. Nuolatinis SEO ar turinio darbas yra atskira apimtis, jei jo nėra pasiūlyme.",
      },
    ],
  },
  {
    id: "prieziura",
    title: "Nuosavybė ir pagalba",
    items: [
      {
        q: "Kam priklausys svetainė ir jos kodas?",
        a: "Jums. Paleidžiant perduodame svetainės kodą ir turinį. Trečiųjų šalių paslaugų, šriftų ar vaizdų licencijos galioja pagal jų tiekėjų sąlygas. Prieigas ir naudojamas paslaugas aptariame perduodami projektą.",
      },
      {
        q: "Kokia pagalba teikiama po paleidimo?",
        a: "30 dienų pagalba. Kiek ji apima ir kaip pranešti apie problemą, aptariame perduodami svetainę. Naujos funkcijos ar didesni pakeitimai – atskirai. Ilgesnei pagalbai galima sutarti priežiūros planą.",
      },
      {
        q: "Kiek kainuoja svetainės priežiūra?",
        a: "Priežiūra kainuoja €25 per mėnesį: atnaujinimai, atsarginės kopijos, veikimo stebėjimas ir iki 30 min. smulkių darbų. SEO ir priežiūra – €149 per mėnesį, ne trumpiau kaip 3 mėnesius. Talpinimą ir domeną mokate jų tiekėjams patys.",
      },
      {
        q: "Ar dirbate su klientais visoje Lietuvoje?",
        a: "Taip, visoje Lietuvoje. Projekto informaciją ir pastabas galime derinti nuotoliu. Pokalbio formatą ir bendravimo kanalą sutariame prieš pradėdami.",
      },
    ],
  },
  {
    id: "botas",
    title: "Pokalbių botas",
    items: [
      { q: "Ką daro pokalbių botas?", a: "Atsako į klientų žinutes pagal jūsų patvirtintą informaciją: paaiškina paslaugas, kainas ir darbo laiką, paima telefono numerį ir į „Telegram“ praneša, kam paskambinti." },
      { q: "Kiek kainuoja pokalbių botas?", a: `Paruošimas kainuoja ${prices.chatbot} vieną kartą, priežiūra – ${prices.chatbotMonthly} per mėnesį. Į mėnesio kainą viskas jau įskaičiuota: boto atsakymai pagal sutartą kiekį, serveris, stebėjimas, pakeitimai ir pagalba.${botOffer.active ? ` Nuo ${botOffer.nextFrom} paruošimas kainuos ${botOffer.nextPrice}.` : ""}` },
      { q: "Ką botas daro, kai nežino atsakymo?", a: "Pasako, kad tikslaus atsakymo neturi, ir klausimą perduoda jums. Kainų, nuolaidų ir terminų pats nekuria. Įrašote atsakymą, patvirtinate, ir kitą kartą botas atsako pats." },
      { q: "Ar klientas žinos, kad rašo su botu?", a: "Taip. Pirmoje žinutėje botas pasako, kad yra virtualus asistentas." },
    ],
  },
]

export const allFaq = faqGroups.flatMap((group) => group.items)
