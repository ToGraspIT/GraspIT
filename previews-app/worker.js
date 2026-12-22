// Cloudflare entry: static pages come from dist, the contact form reuses the shared Node handler.
import { createServer } from "node:http"
import { handleAsNodeRequest } from "cloudflare:node"
import { env } from "cloudflare:workers"
import { contactConfig, createContactHandler } from "./server/contact.ts"

const port = 8080
createServer(createContactHandler(contactConfig(), mail => env.EMAIL.send(mail))).listen(port)

export default {
  fetch(request, env) {
    if (new URL(request.url).pathname === "/api/contact") return handleAsNodeRequest(port, request)
    return env.ASSETS.fetch(request)
  },
}
