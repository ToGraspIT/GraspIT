// Tells Bing and the other IndexNow engines which pages changed (https://www.indexnow.org/documentation).
// "changed" runs before the deploy and compares the new build with the live site; "send" runs after it.
import { readFile, writeFile } from "node:fs/promises"
import { pages } from "../dist-ssr/prerender.js"

const origin = "https://tograspit.lt"
const key = "a40992b39b573ac83a2d5e9bf14022f2" // public by design: the same key is served from public/
const listFile = "dist-ssr/indexnow.json"

const content = (html) =>
  [/<title>.*?<\/title>/s, /<meta name="description"[^>]*>/, /<main.*<\/main>/s].map((part) => html.match(part)?.[0]).join("\n")

if (process.argv[2] === "changed") {
  const changed = await Promise.all(
    Object.keys(pages).map(async (path) => {
      const url = path === "/" ? `${origin}/` : `${origin}${path}/`
      const live = await fetch(url).then((response) => response.text())
      const built = await readFile(`dist${path === "/" ? "" : path}/index.html`, "utf8")
      return content(live) === content(built) ? [] : [url]
    })
  )
  await writeFile(listFile, JSON.stringify(changed.flat()))
  console.log(`IndexNow: ${changed.flat().length} changed pages.`, changed.flat())
} else if (process.argv[2] === "send") {
  const urlList = JSON.parse(await readFile(listFile, "utf8"))
  if (urlList.length) {
    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: "tograspit.lt", key, urlList }),
    })
    if (!response.ok) throw new Error(`The site is published, but IndexNow refused the list: ${response.status} ${await response.text()}`)
    console.log(`IndexNow: sent ${urlList.length} pages (${response.status}).`)
  }
}
