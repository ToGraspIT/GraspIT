import { useEffect, useRef, useState } from "react"
import { Volume2, VolumeX } from "lucide-react"

// Our own bot ad (studio project 2026-12-30_boto-paaiskinimas, v5). Music: "House Vibez" by Lily J, Mixkit free licence.
// It starts by itself without sound when it comes into view; the button starts it again from the beginning with sound.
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
  const toggle = () => {
    const element = video.current
    if (!element) return
    element.muted = !element.muted
    if (element.muted) return
    element.volume = 1
    element.currentTime = 0
    element.play().catch(() => {})
  }
  const Icon = muted ? VolumeX : Volume2
  return <section className="bg-foreground text-white" aria-label="Boto reklama"><div className="mx-auto max-w-[1280px] md:px-8 md:py-14">
    <video ref={video} src="/ads/botas.mp4" poster="/ads/botas.jpg" width={1280} height={720} muted playsInline controls preload="none" onVolumeChange={event => setMuted(event.currentTarget.muted)} className="block h-auto w-full md:rounded-xl" aria-label="28 sekundžių reklama su muzika, be balso: klientas negauna atsakymo ir nueina pas kitą, o botas atsako per sekundes" />
    <div className="px-5 py-5 md:px-0 md:pb-0"><button type="button" onClick={toggle} style={{ color: "var(--foreground)" }} className="inline-flex min-h-14 cursor-pointer items-center justify-center gap-3 rounded-md bg-white px-7 text-lg font-semibold max-sm:w-full"><Icon className="size-6" aria-hidden="true" />{muted ? "Įjungti garsą" : "Išjungti garsą"}</button></div>
  </div></section>
}
