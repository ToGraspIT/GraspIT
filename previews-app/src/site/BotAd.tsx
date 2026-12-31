import { useEffect, useRef, useState } from "react"
import { VolumeX } from "lucide-react"

// Our own bot ad (studio project 2026-12-30_boto-paaiskinimas, v5). Music: "House Vibez" by Lily J, Mixkit free licence.
// It starts by itself without sound when it comes into view; the button on it starts it again from the beginning with sound
// and then goes away (the player has its own volume control).
// With reduced motion it waits for a press.
export function BotAd() {
  const video = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(true)
  useEffect(() => {
    const element = video.current
    if (!element || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      element.play().catch(() => {})
    }, { threshold: .5 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  const playWithSound = () => {
    const element = video.current
    if (!element) return
    element.muted = false
    element.volume = 1
    element.currentTime = 0
    element.play().catch(() => {})
  }
  return <section className="bg-foreground text-white" aria-label="Boto reklama"><div className="mx-auto max-w-[1280px] md:px-8 md:py-14"><div className="relative">
    <video ref={video} src="/ads/botas.mp4" poster="/ads/botas.jpg" width={1280} height={720} muted playsInline controls preload="none" onVolumeChange={event => setMuted(event.currentTarget.muted)} className="block h-auto w-full md:rounded-xl" aria-label="28 sekundžių reklama su muzika, be balso: klientas negauna atsakymo ir nueina pas kitą, o botas atsako per sekundes" />
    {muted && <button type="button" onClick={playWithSound} style={{ color: "var(--foreground)" }} className="absolute top-3 right-3 inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-md bg-[var(--raise)] px-4 font-bold md:top-6 md:right-6 md:min-h-16 md:px-7 md:text-xl"><VolumeX className="size-5 md:size-7" aria-hidden="true" />Įjungti garsą</button>}
  </div></div></section>
}
