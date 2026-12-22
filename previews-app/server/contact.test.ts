import assert from "node:assert/strict"
import { createServer } from "node:http"
import { test } from "node:test"
import { createContactHandler, type ContactConfig, type ContactMail } from "./contact.ts"

const config = { from: "sender@example.invalid", to: "owner@example.invalid", origin: "https://site.example.invalid", sitekey: "test-sitekey", secret: "test-secret" }
const valid = { name: "Testas", email: "visitor@example.invalid", service: "Svetainė", budget: "Dar nežinau", message: "Tai yra tik izoliuotas formos bandymas.", website: "", token: "test-token" }
const passed = { success: true, action: "contact", hostname: "site.example.invalid" }
const check = (result: object, status = 200): typeof fetch => async () => Response.json(result, { status })
const contactHandler = (settings: ContactConfig, send: (mail: ContactMail) => Promise<unknown>, siteverify = check(passed)) => createContactHandler(settings, send, siteverify)
async function withApi(handler: ReturnType<typeof createContactHandler>, run: (url: string) => Promise<void>) {
  const server = createServer((req, res) => { void handler(req, res) })
  await new Promise<void>(resolve => server.listen(0, "127.0.0.1", resolve))
  const address = server.address()
  assert.ok(address && typeof address === "object")
  try { await run(`http://127.0.0.1:${address.port}`) }
  finally { server.closeAllConnections(); await new Promise<void>(resolve => server.close(() => resolve())) }
}
const post = (url: string, body: unknown, origin = url) => fetch(url, { method: "POST", headers: { "Content-Type": "application/json", Origin: origin }, body: JSON.stringify(body) })

test("unconfigured delivery never reports successful submission", async () => {
  await withApi(contactHandler({}, async () => { throw new Error("Transport must not be called") }), async url => {
    assert.deepEqual(await (await fetch(url)).json(), { enabled: false })
    assert.equal((await post(url, valid)).status, 503)
  })
})
test("valid request goes only to the configured inbox, with the visitor as reply-to", async () => {
  const sent: ContactMail[] = []
  await withApi(contactHandler(config, async mail => { sent.push(mail) }), async url => {
    assert.deepEqual(await (await fetch(url)).json(), { enabled: true, sitekey: config.sitekey })
    assert.deepEqual(await (await post(url, { ...valid, to: "other@example.invalid", from: "other@example.invalid" })).json(), { sent: true })
  })
  assert.equal(sent.length, 1)
  assert.deepEqual(Object.keys(sent[0]).sort(), ["from", "replyTo", "subject", "text", "to"])
  assert.deepEqual(sent[0].from, { email: config.from, name: "ToGraspIT" })
  assert.equal(sent[0].to, config.to); assert.equal(sent[0].replyTo, valid.email)
  assert.ok(sent[0].text.includes(valid.message))
})
test("header and recipient injection attempts are refused", async () => {
  await withApi(contactHandler(config, async () => { throw new Error("Transport must not be called") }), async url => {
    const attacks = [
      { email: "a@example.invalid\r\nBcc: victim@example.invalid" }, { email: "a@example.invalid,victim@example.invalid" },
      { email: "x,victim@example.invalid" }, { email: "<victim@example.invalid>" }, { email: ["a@example.invalid"] },
      { name: "Testas\r\nBcc: victim@example.invalid" }, { service: "Svetainė\r\nBcc: victim@example.invalid" },
      { budget: "500\nEl. paštas: attacker@example.invalid" }, { budget: "500\u2028El. paštas: attacker@example.invalid" },
      { name: "Test\u0000as" }, { name: "Test\u202Esa" }, { email: "a\u0000@example.invalid" }, { email: "a\u200B@example.invalid" },
      { name: { toString: "Testas" } }, { message: { $ne: null } }, { service: "__proto__" }, { service: "constructor" },
    ]
    for (const [index, attack] of attacks.entries()) {
      const response = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", Origin: url, "CF-Connecting-IP": `192.0.2.${index}` }, body: JSON.stringify({ ...valid, ...attack }) })
      assert.equal(response.status, 400, JSON.stringify(attack))
    }
  })
})
test("markup in a message is delivered as plain text", async () => {
  const message = "<script>alert(1)</script> <img src=x onerror=alert(1)>"
  await withApi(contactHandler(config, async mail => { assert.ok(mail.text.endsWith(message)); assert.equal("html" in mail, false) }), async url => {
    assert.equal((await post(url, { ...valid, message })).status, 200)
  })
})
test("invalid fields, honeypot, foreign origin, and oversized payload never reach the email service", async () => {
  await withApi(contactHandler(config, async () => { throw new Error("Transport must not be called") }), async url => {
    assert.equal((await post(url, { ...valid, email: "bad" })).status, 400)
    assert.equal((await post(url, { ...valid, service: "Unexpected" })).status, 400)
    assert.equal((await post(url, { ...valid, website: "spam" })).status, 400)
    assert.equal((await post(url, valid, "https://other.example.invalid")).status, 403)
    assert.equal((await post(url, { ...valid, message: "a".repeat(17000) })).status, 413)
  })
})
test("provider errors never return a success response", async () => {
  await withApi(contactHandler(config, async () => { throw Object.assign(new Error("rejected"), { code: "E_DELIVERY_FAILED" }) }), async url => {
    const response = await post(url, valid)
    assert.equal(response.status, 502); assert.equal(((await response.json()) as { sent?: boolean }).sent, undefined)
  })
})
test("the sixth attempt within a minute is rate limited", async () => {
  await withApi(contactHandler(config, async () => {}), async url => {
    for (let index = 0; index < 5; index++) assert.equal((await post(url, valid)).status, 200)
    const response = await post(url, valid)
    assert.equal(response.status, 429); assert.equal(response.headers.get("retry-after"), "60")
  })
})
test("every service offered on the contact form is accepted", async () => {
  for (const service of ["AI automatizacija", "Programa", "SEO ir priežiūra", "Integracijos"]) {
    await withApi(contactHandler(config, async () => {}), async url => {
      assert.equal((await post(url, { ...valid, service })).status, 200, service)
    })
  }
})
test("one visitor's limit does not block another visitor", async () => {
  await withApi(contactHandler(config, async () => {}), async url => {
    const from = (ip: string) => fetch(url, { method: "POST", headers: { "Content-Type": "application/json", Origin: url, "CF-Connecting-IP": ip }, body: JSON.stringify(valid) })
    for (let index = 0; index < 5; index++) await from("192.0.2.1")
    assert.equal((await from("192.0.2.1")).status, 429)
    assert.equal((await from("192.0.2.2")).status, 200)
  })
})
test("a BOM or spaces around hosting values do not reach the email service", async () => {
  const bom = "\uFEFF"
  await withApi(contactHandler({ ...config, from: `${bom}${config.from}\n`, to: ` ${bom}${config.to}` }, async mail => {
    assert.equal(mail.from.email, config.from); assert.equal(mail.to, config.to)
  }), async url => {
    assert.equal((await post(url, valid)).status, 200)
  })
})
test("without both Turnstile keys the form stays closed", async () => {
  for (const missing of ["sitekey", "secret"]) {
    await withApi(contactHandler({ ...config, [missing]: "" }, async () => { throw new Error("Transport must not be called") }), async url => {
      assert.deepEqual(await (await fetch(url)).json(), { enabled: false })
      assert.equal((await post(url, valid)).status, 503)
    })
  }
})
test("the check receives the secret, token and visitor address", async () => {
  const calls: URLSearchParams[] = []
  const siteverify: typeof fetch = async (_url, init) => { calls.push(init!.body as URLSearchParams); return Response.json(passed) }
  await withApi(contactHandler(config, async () => {}, siteverify), async url => {
    assert.equal((await post(url, { ...valid, email: "bad" })).status, 400)
    assert.equal(calls.length, 0)
    assert.equal((await post(url, valid)).status, 200)
  })
  assert.deepEqual(Object.fromEntries(calls[0]), { secret: config.secret, response: valid.token, remoteip: "127.0.0.1" })
})
test("a missing, oversized, refused, reused or foreign check never sends mail", async () => {
  const cases: [string, object, typeof fetch][] = [
    ["missing", { token: undefined }, check(passed)], ["not text", { token: ["test-token"] }, check(passed)], ["oversized", { token: "a".repeat(2049) }, check(passed)],
    ["refused", {}, check({ success: false, "error-codes": ["invalid-input-response"] })], ["reused", {}, check({ success: false, "error-codes": ["timeout-or-duplicate"] })],
    ["other form", {}, check({ ...passed, action: "login" })], ["other site", {}, check({ ...passed, hostname: "other.example.invalid" })],
    ["error status", {}, check(passed, 500)], ["unreachable", {}, async () => { throw new TypeError("fetch failed") }],
  ]
  for (const [name, change, siteverify] of cases) {
    await withApi(contactHandler(config, async () => { throw new Error("Transport must not be called") }, siteverify), async url => {
      const response = await post(url, { ...valid, ...change })
      assert.equal(response.status, 403, name); assert.equal(((await response.json()) as { sent?: boolean }).sent, undefined)
    })
  }
})
test("hidden control and direction characters are removed from the message, normal text stays", async () => {
  const text = "Pirma eilutė\r\n\tAntra: ąčęėįšųūž 👩‍💻 'OR 1=1; DROP TABLE x;-- ${7*7} {{7*7}}"
  await withApi(contactHandler(config, async mail => { assert.ok(mail.text.endsWith(`\n\n${text}`)) }), async url => {
    assert.equal((await post(url, { ...valid, message: `\u202E${text}\u0000\u001B` })).status, 200)
    assert.equal((await post(url, { ...valid, message: "\u0000".repeat(20) })).status, 400)
  })
})
test("fields the form does not have, prototype keys and broken JSON change nothing", async () => {
  const sent: ContactMail[] = []
  await withApi(contactHandler(config, async mail => { sent.push(mail) }), async url => {
    const raw = (body: string) => fetch(url, { method: "POST", headers: { "Content-Type": "application/json", Origin: url }, body })
    assert.equal((await raw(JSON.stringify({ ...valid, cc: "x@example.invalid", bcc: "x@example.invalid", subject: "x", html: "<b>x</b>" }).replace("{", '{"__proto__":{"to":"x@example.invalid"},'))).status, 200)
    for (const broken of ["{", "[]", "null", '"text"']) assert.equal((await raw(broken)).status, 400, broken)
  })
  assert.equal(sent.length, 1); assert.equal(sent[0].to, config.to)
  assert.deepEqual(Object.keys(sent[0]).sort(), ["from", "replyTo", "subject", "text", "to"])
  assert.equal(({} as { to?: string }).to, undefined)
})
