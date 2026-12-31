import { useEffect, useRef } from "react"

// Our own bot ad (studio project 2026-12-30_boto-paaiskinimas, v4 LT). It has no sound track: the draft music is not licensed.
// It starts by itself when it comes into view; the player controls stop it. With reduced motion it waits for a press.
export function BotAd() {
  const video = useRef<HTMLVideoElement>(null)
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
  return <section className="bg-foreground text-white" aria-label="Boto reklama"><div className="mx-auto max-w-[1280px] md:px-8 md:py-14">
    <video ref={video} src="/ads/botas.mp4" poster="/ads/botas.jpg" width={1280} height={720} muted playsInline controls preload="none" className="block h-auto w-full md:rounded-xl" aria-label="28 sekundžių reklama be garso: klientas negauna atsakymo ir nueina pas kitą, o botas atsako per sekundes" />
  </div></section>
}
