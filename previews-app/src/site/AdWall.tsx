import { useRef, useState } from "react"
import { Pause, Play } from "lucide-react"

export type Ad = { src: string; name: string; note: string; result?: string }

// Our own ads for Viltauta (blinds and roller shutters, Kretinga). Files are copies of the finished videos.
export const viltautaAds: Ad[] = [
  { src: "meta-1", name: "Tikra žaliuzė", note: "Mokama „Facebook“ reklama. Žaliuzė kyla, ir iškart matyti, kaip ji veikia." },
  { src: "metai", name: "Senus metus uždarom", note: "Žaliuzė užsidaro su 2026-aisiais ir atsidaro su 2027-aisiais." },
  { src: "naujakuriams", name: "Naujakuriams", note: "Trys gaminiai ir jų kainos per 12 sekundžių." },
  { src: "matavimas", name: "Matavimas nemokamai", note: "Pirmoje sekundėje – žiūrovo miestas." },
  { src: "matmenys", name: "Nežinote lango matmenų?", note: "Atsakymas į klausimą, kuris stabdo pirkėją." },
  { src: "sventes", name: "Šventėms – jaukesni namai", note: "Kalėdinis video tik iš tikrų darbų kadrų." },
  { src: "kambariai", name: "Kuri žaliuzė kuriam kambariui", note: "Skaidrės: svetainė, virtuvė, vonia, dideli langai." },
  { src: "meta-3", name: "Kalėdinė", note: "Mokama „Facebook“ reklama šventiniam laikotarpiui." },
]
export const viltautaPosts = [
  { src: "post-langai", alt: "Viltautos įrašas „Šventėms – jaukesni namai“ su trimis langais ir kainomis" },
  { src: "post-cekis", alt: "Viltautos įrašas: vieno lango kaina parodyta kaip čekis" },
  { src: "post-vonia", alt: "Viltautos įrašas „Vonioje žiūrovų nereikia“" },
  { src: "post-medines", alt: "Viltautos įrašas apie medines žaliuzes nuo 90 €/m²" },
]
// Ideas for the library: what we wanted to try and how each one was made.
export const adIdeas: Ad[] = [
  { src: "akis", name: "Akis meluoja", note: "Dvi vienodos žaliuzės koridoriuje, bet viena atrodo dvigubai didesnė. Iš optinės iliuzijos išėjo reklama apie nemokamą matavimą.", result: "Tikra žaliuzė, DI sukurtas koridorius" },
  { src: "kaimynai", name: "Ką mato kaimynai", note: "O jei žaliuzių reklama būtų multfilmas? Du kaimynai, vienas langas ir klausimas, ar visi mato jūsų vakarienę.", result: "Multfilmas, balsai sukurti su DI" },
  { src: "stebi", name: "Kažkas mane stebi", note: "Pradžia kaip siaubo filme: kamera iš krūmų artėja prie apšviesto lango. Tada nusileidžia roletas.", result: "Tikra kliento svetainė, DI pridėjo naktį" },
  { src: "medis", name: "Mašinų nebėra, medis liko", note: "Roletas uždengia stovėjimo aikštelę ir palieka tik gražiąją vaizdo dalį.", result: "Tikras langas ir tikras roletas" },
  { src: "medines-3d", name: "Žaliuzė kaip kvepalai", note: "Bandymas parodyti medines žaliuzes taip, kaip rodoma prabangi kosmetika: tamsa, šviesa ir medžio raštas iš arti.", result: "Visa scena sukurta 3D programa „Blender“" },
  { src: "telefonai-3d", name: "Svetainės ant 3D telefonų", note: "Pirmoji mūsų pačių reklama: tikros klientų svetainės skrieja ant trimačių telefonų.", result: "„Blender“ ir tikri svetainių vaizdai" },
]

// Posters in a row; pressing one plays it in place and stops the others. Sound is off, so nothing starts talking.
export function AdWall({ ads, dark = false, tilt = false }: { ads: Ad[]; dark?: boolean; tilt?: boolean }) {
  const [playing, setPlaying] = useState<number | null>(null)
  const videos = useRef<(HTMLVideoElement | null)[]>([])
  function toggle(index: number) {
    videos.current.forEach((video, i) => { if (i !== index) video?.pause() })
    if (playing === index) { videos.current[index]?.pause(); setPlaying(null); return }
    setPlaying(index)
    videos.current[index]?.play().catch(() => setPlaying(null))
  }
  return <ul className={`ad-wall ${tilt ? "ad-wall-tilt" : ""}`}>
    {ads.map((ad, index) => <li key={ad.src}>
      <button type="button" onClick={() => toggle(index)} aria-pressed={playing === index} aria-label={`${ad.name}: ${playing === index ? "sustabdyti" : "paleisti"} video`} className="ad-card">
        <video ref={element => { videos.current[index] = element }} src={`/ads/${ad.src}.mp4`} poster={`/ads/${ad.src}.jpg`} muted loop playsInline preload="none" width={540} height={960} />
        <span aria-hidden="true">{playing === index ? <Pause className="size-5 fill-current" /> : <Play className="size-5 fill-current" />}</span>
      </button>
      <h3 className="mt-4 text-xl leading-tight font-bold">{ad.name}</h3>
      <p className={`mt-2 leading-relaxed ${dark ? "text-white/85" : "text-muted-foreground"}`}>{ad.note}</p>
      {ad.result && <p className="mt-3 border-t border-current/30 pt-3 text-sm font-semibold">{ad.result}</p>}
    </li>)}
  </ul>
}
