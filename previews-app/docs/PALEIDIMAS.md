# ToGraspIT: ką dar reikės pateikti

## Kad pradėtų veikti užklausų siuntimas

1. **Užklausų gavėjo el. paštas** — adresas, į kurį turi ateiti klientų užklausos (`CONTACT_TO`).
2. **Siuntėjo domenas ir adresas** — `uzklausos@tograspit.lt` (`CONTACT_FROM`, įrašytas `wrangler.jsonc`). Domeną reikia įjungti Cloudflare „Email Sending“.
3. **Gavėjo adreso patvirtinimas** — Cloudflare atsiunčia laišką į `CONTACT_TO` adresą, jame reikia paspausti nuorodą. API rakto nereikia.
4. **Galutinis svetainės adresas** — pvz., `https://jusu-domenas.lt` (`SITE_URL`). Jis naudojamas domeno patikrai, canonical adresams ir sitemap.
5. **Talpinimo vieta, vykdanti API**. Paruoštas `api/contact.js` Vercel Node funkcijai; Vite dev ir preview aplinkoje veikia tas pats serverio handleris. Vien statiško failų talpinimo neužtenka laiškams siųsti. Cloudflare platformai tą patį handlerį prijungia `worker.js` (žr. `README.md`).

Tuščias konfigūracijos pavyzdys yra `.env.example`. Vietiniam bandymui nukopijuokite į `.env.local`, užpildykite reikšmes ir perkraukite serverį. Vercel aplinkoje įrašykite tas pačias reikšmes kaip serverio aplinkos kintamuosius ir atlikite naują deployment.

Kol konfigūracija tuščia, forma siūlo tik aiškiai pažymėtą aprašymo atsisiuntimą. Ji neapsimeta išsiuntusi užklausą. Prijungus paslaugą atsiras siuntimo mygtukas, laukiama tikro serverio patvirtinimo, o klaidos atveju įrašai liks formoje.

## Vieši kontaktai ir turinys

- Viešas el. paštas (`VITE_CONTACT_EMAIL`) ir, jei norite, telefonas (`VITE_CONTACT_PHONE`). Tai gali skirtis nuo vidinio užklausų gavėjo adreso.
- Studijos / įmonės duomenys, kuriuos norite skelbti, ir patvirtinta informacija apie užklausų duomenų tvarkymą: kas gauna duomenis, kur jie laikomi ir kiek laiko juos saugosite. Dabar formoje yra trumpas paskirties paaiškinimas, ne išsami privatumo politika.
- Tikri klientų atsiliepimai, kuriuos klientai sutiko skelbti: tekstas, vardas, įmonė ar projektas. Išgalvoti atsiliepimai nerodomi.
- Colorlisse ir Kalvita pristatymų patvirtinimas: ar teisingai įvardytos projekto dalys ir jūsų indėlis. Patvirtinti terminai ar rezultatai gali būti pridėti vėliau; jie nebuvo išgalvoti.
- Jei norite tikro „prieš / po“ palyginimo — ankstesnės svetainės kadrai. Dabar vietoj jo įgyvendintas interaktyvus, aiškiai pažymėtas struktūros pavyzdys.

## Kas jau padaryta

- Atskiri `/darbai/colorlisse/` ir `/darbai/kalvita/` pristatymai.
- Konkrečių verslo situacijų blokai su nuorodomis į tinkamas paslaugas.
- Interaktyvus svetainės dalių pavyzdys.
- Paketų apimties paaiškinimas ir pavyzdinė keturių puslapių struktūra.
- Paslaugos pasirinkimo, turinio pasirengimo ir termino perdavimas į užklausos formą.
- Tikras serverio siuntimo adapteris, validacija, dydžio ir dažnio ribojimas, klaidų bei sėkmės būsenos; patikrinta su imituota siuntimo paslauga, tikrų laiškų nesiųsta.
- Pašalinti pavyzdiniai kontaktai, atsiliepimų rezervai ir įprastoje peržiūroje tušti media blokai.

Cloudflare Email Sending dokumentacija: https://developers.cloudflare.com/email-service/

## Statistika ir „Google“ paieška

1. **Google Analytics 4**: sukurkite „property“ svetainei ir gautą `G-…` įrašykite į `VITE_GA_ID` prieš build. Tada pranešimas ima klausti „Sutinku / Nesutinku“, o slapukų ir privatumo puslapiai pasikeičia patys. Be ID statistikos nėra.
2. **Search Console**: patvirtinkite domeną per DNS (Cloudflare) arba įrašykite `GSC_TOKEN`. Tada pateikite `/sitemap.xml`.
3. Įvykiai GA4: `choose_service` (paslauga ir paketas), `contact` (telefonas ar el. paštas), `generate_lead` (išsiųsta užklausa). `generate_lead` pažymėkite kaip „key event“. Kad matytumėte paketus ataskaitose, sukurkite „custom dimensions“: `service`, `package`, `from_page`, `method`.
