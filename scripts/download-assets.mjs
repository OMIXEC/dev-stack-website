import { writeFileSync, mkdirSync } from "fs"
import { join } from "path"

const DOMAINS = [
  "flutter.dev",
  "kotlinlang.org",
  "expo.dev",
  "capacitorjs.com",
  "developer.apple.com",
  "reactnative.dev",
  "dotnet.microsoft.com",
  "developer.android.com",
  "nextjs.org",
  "react.dev",
  "vuejs.org",
  "svelte.dev",
  "astro.build",
  "solidjs.com",
  "angular.dev",
  "remix.run",
  "nuxt.com",
  "blazor.net",
  "tailwindcss.com",
  "ui.shadcn.com",
  "radix-ui.com",
  "chakra-ui.com",
  "mantine.dev",
  "mui.com",
  "getbootstrap.com",
  "nodejs.org",
  "bun.sh",
  "deno.com",
  "fastapi.tiangolo.com",
  "go.dev",
  "rubyonrails.org",
  "phoenixframework.org",
  "nestjs.com",
  "hono.dev",
  "spring.io",
  "vercel.com",
  "aws.amazon.com",
  "cloud.google.com",
  "azure.microsoft.com",
  "cloudflare.com",
  "fly.io",
  "railway.app",
  "render.com",
  "netlify.com",
  "digitalocean.com",
  "firebase.google.com",
  "postgresql.org",
  "neon.tech",
  "supabase.com",
  "planetscale.com",
  "mysql.com",
  "mongodb.com",
  "redis.io",
  "sqlite.org",
  "convex.dev",
  "turso.tech",
  "prisma.io",
  "orm.drizzle.team",
  "kysely.dev",
  "typeorm.io",
  "sequelize.org",
  "clerk.com",
  "auth0.com",
  "authjs.dev",
  "workos.com",
  "better-auth.com",
  "appwrite.io",
  "sentry.io",
  "datadoghq.com",
  "newrelic.com",
  "grafana.com",
  "prometheus.io",
  "honeycomb.io",
  "axiom.co",
  "betterstack.com",
  "posthog.com",
  "amplitude.com",
  "mixpanel.com",
  "heap.io",
  "june.so",
  "statsig.com",
  "marketingplatform.google.com",
  "plausible.io",
  "usefathom.com",
  "simpleanalytics.com",
  "resend.com",
  "postmarkapp.com",
  "sendgrid.com",
  "mailgun.com",
  "loops.so",
  "stripe.com",
  "lemonsqueezy.com",
  "paddle.com",
  "polar.sh",
  "paypal.com",
  "anthropic.com",
  "openai.com",
  "ai.google.dev",
  "replicate.com",
  "together.ai",
  "groq.com",
  "algolia.com",
  "meilisearch.com",
  "typesense.org",
  "elastic.co",
  "sanity.io",
  "contentful.com",
  "payloadcms.com",
  "strapi.io",
  "notion.so",
  "mdxjs.com",
  "github.com",
  "circleci.com",
  "gitlab.com",
  "buildkite.com",
  "microsoft.com",
]

const OUT = join(import.meta.dirname, "..", "public", "images", "logos")
mkdirSync(OUT, { recursive: true })

async function download(url, dest) {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(8000) })
    if (!res.ok) throw new Error(`${res.status}`)
    const buf = Buffer.from(await res.arrayBuffer())
    writeFileSync(dest, buf)
    return true
  } catch {
    return false
  }
}

async function main() {
  const results = []
  for (const domain of DOMAINS) {
    const safe = domain.replace(/\./g, "-")
    const path = join(OUT, `${safe}.png`)
    const clearbit = `https://logo.clearbit.com/${domain}?size=128`
    const fallback = `https://www.google.com/s2/favicons?domain=${domain}&sz=128`
    const wsvr = (url) => `https://wsrv.nl/?url=${encodeURIComponent(url)}&w=128&h=128&fit=contain&output=png`

    let ok = await download(wsvr(clearbit), path)
    if (!ok) ok = await download(wsvr(fallback), path)
    if (!ok) ok = await download(clearbit, path)
    if (!ok) ok = await download(fallback, path)

    results.push(`${domain}: ${ok ? "OK" : "FAIL"}`)
    if (ok) process.stdout.write(".")
    else process.stdout.write("x")
  }
  console.log("\n\n" + results.join("\n"))
}

main()
