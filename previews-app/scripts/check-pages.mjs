import assert from "node:assert/strict"
import { readFile, access } from "node:fs/promises"
import { pages } from "../dist-ssr/prerender.js"
const titles = new Set()
for (const path of Object.keys(pages)) {
  const html = await readFile(
    `dist${path === "/" ? "" : path}/index.html`,
    "utf8"
  )
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${path}: one h1`)
  assert.ok(html.includes('<html lang="lt">'), `${path}: Lithuanian language`)
  assert.deepEqual(
    [...html.matchAll(/data-theme="([^"]+)"/g)].map(match => match[1]),
    ["bento-swiss"],
    `${path}: only the main Bento × Swiss design`
  )
  assert.ok(!html.includes("<iframe"), `${path}: no embedded design previews`)
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1]
  assert.ok(title && !titles.has(title), `${path}: unique title`)
  titles.add(title)
  assert.match(
    html,
    /<meta name="description" content="[^"]+"/,
    `${path}: description`
  )
  assert.match(
    html,
    /<main id="turinys">.+<\/main>/s,
    `${path}: prerendered main content`
  )
  const card = `og/${path === "/" ? "home" : path.slice(1).replaceAll("/", "-")}.png`
  await access(`public/${card}`)
  assert.match(html, /<meta name="twitter:card" content="summary_large_image"/, `${path}: twitter card`)
  if (process.env.SITE_URL) assert.ok(html.includes(`/${card}"`), `${path}: absolute og:image`)
  for (const [, href] of html.matchAll(/href="(\/[^"?#]*)(?:#[^"]*)?"/g)) {
    if (
      href.startsWith("/assets/") ||
      href.startsWith("/img/") ||
      href === "/favicon.png"
    )
      continue
    assert.ok(
      pages[href.replace(/\/$/, "") || "/"],
      `${path}: known internal link ${href}`
    )
    assert.ok(href.endsWith("/"), `${path}: directory URL ${href}`)
  }
  const scripts = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
  assert.equal(scripts.length, 1, `${path}: one JSON-LD block`)
  const graph = JSON.parse(scripts[0][1])["@graph"]
  assert.ok(graph.some((node) => node["@type"] === "Organization"), `${path}: Organization schema`)
  if (path !== "/") assert.ok(graph.some((node) => node["@type"] === "BreadcrumbList"), `${path}: breadcrumbs schema`)
  if (path.startsWith("/blogas/")) assert.ok(graph.some((node) => node["@type"] === "BlogPosting"), `${path}: BlogPosting schema`)
  if (path === "/duk") {
    const schema = graph.find((node) => node["@type"] === "FAQPage")
    assert.ok(schema, "FAQPage schema")
    assert.equal(schema.mainEntity.length, 26)
    // Only the questions in the page itself: the header menu is a <details> too.
    assert.equal((html.slice(html.indexOf("<main")).match(/<details\b/g) ?? []).length, 26)
    for (const question of schema.mainEntity) {
      assert.ok(
        html.includes(question.name),
        `visible FAQ question: ${question.name}`
      )
      assert.ok(
        html.includes(question.acceptedAnswer.text),
        `visible FAQ answer: ${question.name}`
      )
    }
  }
}
assert.match(
  await readFile("dist/404.html", "utf8"),
  /name="robots" content="noindex"/
)
await assert.rejects(access("dist/stiliai/index.html"), { code: "ENOENT" })
const robots = await readFile("dist/robots.txt", "utf8")
for (const bot of ["GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot"]) assert.ok(robots.includes(`User-agent: ${bot}`), `robots.txt names ${bot}`)
assert.ok(robots.includes("Disallow: /previews/"), "robots.txt hides design previews")
const llms = await readFile("dist/llms.txt", "utf8")
assert.ok(llms.startsWith("# GetIT"), "llms.txt present")
console.log(
  `PASS: ${titles.size} prerendered pages, JSON-LD on every page, robots.txt + llms.txt, unique titles, Lithuanian metadata, internal directory links, 26 visible FAQ answers matching JSON-LD, noindex 404, no alternative designs or gallery.`
)
