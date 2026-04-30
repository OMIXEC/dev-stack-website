"use client"

import Link from "next/link"
import { useCallback, useEffect, useRef, useState } from "react"

type StackOption = { name: string; domain: string }
type Category = {
  id: string
  title: string
  subtitle: string
  options: StackOption[]
}

const CATEGORIES: Category[] = [
  {
    id: "mobile",
    title: "Mobile / App Platform",
    subtitle: "Cross-platform framework",
    options: [
      { name: "Flutter", domain: "flutter.dev" },
      { name: "Kotlin Multiplatform", domain: "kotlinlang.org" },
      { name: "Expo (React Native)", domain: "expo.dev" },
      { name: "Capacitor (Ionic)", domain: "capacitorjs.com" },
      { name: "SwiftUI", domain: "developer.apple.com" },
      { name: "React Native CLI", domain: "reactnative.dev" },
      { name: ".NET MAUI", domain: "dotnet.microsoft.com" },
      { name: "Jetpack Compose", domain: "developer.android.com" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    subtitle: "UI framework",
    options: [
      { name: "Next.js", domain: "nextjs.org" },
      { name: "React", domain: "react.dev" },
      { name: "Vue", domain: "vuejs.org" },
      { name: "Svelte", domain: "svelte.dev" },
      { name: "Astro", domain: "astro.build" },
      { name: "SolidJS", domain: "solidjs.com" },
      { name: "Angular", domain: "angular.dev" },
      { name: "Remix", domain: "remix.run" },
      { name: "Nuxt", domain: "nuxt.com" },
      { name: "Blazor", domain: "blazor.net" },
    ],
  },
  {
    id: "styling",
    title: "Styling / UI",
    subtitle: "Look & feel",
    options: [
      { name: "Tailwind CSS", domain: "tailwindcss.com" },
      { name: "shadcn/ui", domain: "ui.shadcn.com" },
      { name: "Radix UI", domain: "radix-ui.com" },
      { name: "Chakra UI", domain: "chakra-ui.com" },
      { name: "Mantine", domain: "mantine.dev" },
      { name: "MUI", domain: "mui.com" },
      { name: "Bootstrap", domain: "getbootstrap.com" },
    ],
  },
  {
    id: "backend",
    title: "Backend Runtime",
    subtitle: "What runs your code",
    options: [
      { name: "Node.js", domain: "nodejs.org" },
      { name: "Bun", domain: "bun.sh" },
      { name: "Deno", domain: "deno.com" },
      { name: "Python (FastAPI)", domain: "fastapi.tiangolo.com" },
      { name: "Go", domain: "go.dev" },
      { name: "Ruby on Rails", domain: "rubyonrails.org" },
      { name: "Elixir / Phoenix", domain: "phoenixframework.org" },
      { name: "NestJS", domain: "nestjs.com" },
      { name: "Hono", domain: "hono.dev" },
      { name: "ASP.NET Core (.NET)", domain: "dotnet.microsoft.com" },
      { name: "Spring Boot", domain: "spring.io" },
    ],
  },
  {
    id: "compute",
    title: "Compute / Hosting",
    subtitle: "Where it lives",
    options: [
      { name: "Vercel", domain: "vercel.com" },
      { name: "AWS EC2", domain: "aws.amazon.com" },
      { name: "AWS Lambda", domain: "aws.amazon.com" },
      { name: "Google Cloud Run", domain: "cloud.google.com" },
      { name: "Azure App Service", domain: "azure.microsoft.com" },
      { name: "Azure Functions", domain: "azure.microsoft.com" },
      { name: "Cloudflare Workers", domain: "cloudflare.com" },
      { name: "Fly.io", domain: "fly.io" },
      { name: "Railway", domain: "railway.app" },
      { name: "Render", domain: "render.com" },
      { name: "Netlify", domain: "netlify.com" },
      { name: "DigitalOcean", domain: "digitalocean.com" },
      { name: "Firebase Hosting", domain: "firebase.google.com" },
    ],
  },
  {
    id: "database",
    title: "Database",
    subtitle: "Where data sleeps",
    options: [
      { name: "PostgreSQL", domain: "postgresql.org" },
      { name: "Neon", domain: "neon.tech" },
      { name: "Supabase", domain: "supabase.com" },
      { name: "PlanetScale", domain: "planetscale.com" },
      { name: "MySQL", domain: "mysql.com" },
      { name: "MongoDB", domain: "mongodb.com" },
      { name: "Firebase Firestore", domain: "firebase.google.com" },
      { name: "DynamoDB", domain: "aws.amazon.com" },
      { name: "Convex", domain: "convex.dev" },
      { name: "Turso", domain: "turso.tech" },
      { name: "Redis", domain: "redis.io" },
      { name: "SQLite", domain: "sqlite.org" },
      { name: "SQL Server", domain: "microsoft.com" },
      { name: "Cosmos DB", domain: "azure.microsoft.com" },
    ],
  },
  {
    id: "orm",
    title: "ORM / Data Layer",
    subtitle: "How you query",
    options: [
      { name: "Prisma", domain: "prisma.io" },
      { name: "Drizzle", domain: "orm.drizzle.team" },
      { name: "Kysely", domain: "kysely.dev" },
      { name: "TypeORM", domain: "typeorm.io" },
      { name: "Sequelize", domain: "sequelize.org" },
      { name: "Raw SQL", domain: "postgresql.org" },
      { name: "Entity Framework Core", domain: "dotnet.microsoft.com" },
    ],
  },
  {
    id: "auth",
    title: "Auth",
    subtitle: "Who's logging in",
    options: [
      { name: "Clerk", domain: "clerk.com" },
      { name: "Auth0", domain: "auth0.com" },
      { name: "Supabase Auth", domain: "supabase.com" },
      { name: "NextAuth / Auth.js", domain: "authjs.dev" },
      { name: "WorkOS", domain: "workos.com" },
      { name: "Firebase Auth", domain: "firebase.google.com" },
      { name: "Better Auth", domain: "better-auth.com" },
      { name: "AWS Cognito", domain: "aws.amazon.com" },
      { name: "Microsoft Entra ID", domain: "microsoft.com" },
      { name: "Appwrite", domain: "appwrite.io" },
    ],
  },
  {
    id: "storage",
    title: "File / Blob Storage",
    subtitle: "Big binary stuff",
    options: [
      { name: "AWS S3", domain: "aws.amazon.com" },
      { name: "Vercel Blob", domain: "vercel.com" },
      { name: "Cloudflare R2", domain: "cloudflare.com" },
      { name: "Google Cloud Storage", domain: "cloud.google.com" },
      { name: "Azure Blob", domain: "azure.microsoft.com" },
      { name: "UploadThing", domain: "uploadthing.com" },
    ],
  },
  {
    id: "monitoring",
    title: "Monitoring / APM",
    subtitle: "Is it on fire?",
    options: [
      { name: "Sentry", domain: "sentry.io" },
      { name: "Datadog", domain: "datadoghq.com" },
      { name: "New Relic", domain: "newrelic.com" },
      { name: "AWS CloudWatch", domain: "aws.amazon.com" },
      { name: "Google Cloud Monitoring", domain: "cloud.google.com" },
      { name: "Grafana", domain: "grafana.com" },
      { name: "Prometheus", domain: "prometheus.io" },
      { name: "Honeycomb", domain: "honeycomb.io" },
      { name: "Axiom", domain: "axiom.co" },
      { name: "Better Stack", domain: "betterstack.com" },
    ],
  },
  {
    id: "analytics",
    title: "Product Analytics",
    subtitle: "What users actually do",
    options: [
      { name: "PostHog", domain: "posthog.com" },
      { name: "Amplitude", domain: "amplitude.com" },
      { name: "Mixpanel", domain: "mixpanel.com" },
      { name: "Heap", domain: "heap.io" },
      { name: "June", domain: "june.so" },
      { name: "Statsig", domain: "statsig.com" },
    ],
  },
  {
    id: "webanalytics",
    title: "Web Analytics",
    subtitle: "Pageviews & vitals",
    options: [
      { name: "Vercel Analytics", domain: "vercel.com" },
      { name: "Google Analytics", domain: "marketingplatform.google.com" },
      { name: "Plausible", domain: "plausible.io" },
      { name: "Fathom", domain: "usefathom.com" },
      { name: "Simple Analytics", domain: "simpleanalytics.com" },
    ],
  },
  {
    id: "email",
    title: "Transactional Email",
    subtitle: "Reset link, receipts",
    options: [
      { name: "Resend", domain: "resend.com" },
      { name: "Postmark", domain: "postmarkapp.com" },
      { name: "SendGrid", domain: "sendgrid.com" },
      { name: "AWS SES", domain: "aws.amazon.com" },
      { name: "Mailgun", domain: "mailgun.com" },
      { name: "Loops", domain: "loops.so" },
    ],
  },
  {
    id: "payments",
    title: "Payments",
    subtitle: "Take the money",
    options: [
      { name: "Stripe", domain: "stripe.com" },
      { name: "Lemon Squeezy", domain: "lemonsqueezy.com" },
      { name: "Paddle", domain: "paddle.com" },
      { name: "Polar", domain: "polar.sh" },
      { name: "PayPal", domain: "paypal.com" },
    ],
  },
  {
    id: "ai",
    title: "AI / LLM",
    subtitle: "The smart bits",
    options: [
      { name: "Anthropic Claude", domain: "anthropic.com" },
      { name: "OpenAI", domain: "openai.com" },
      { name: "Vercel AI SDK", domain: "vercel.com" },
      { name: "Google Gemini", domain: "ai.google.dev" },
      { name: "Replicate", domain: "replicate.com" },
      { name: "Together AI", domain: "together.ai" },
      { name: "Groq", domain: "groq.com" },
    ],
  },
  {
    id: "search",
    title: "Search",
    subtitle: "Find stuff fast",
    options: [
      { name: "Algolia", domain: "algolia.com" },
      { name: "Meilisearch", domain: "meilisearch.com" },
      { name: "Typesense", domain: "typesense.org" },
      { name: "Elastic", domain: "elastic.co" },
      { name: "Postgres FTS", domain: "postgresql.org" },
    ],
  },
  {
    id: "cms",
    title: "CMS / Content",
    subtitle: "Marketing & blog",
    options: [
      { name: "Sanity", domain: "sanity.io" },
      { name: "Contentful", domain: "contentful.com" },
      { name: "Payload", domain: "payloadcms.com" },
      { name: "Strapi", domain: "strapi.io" },
      { name: "Notion", domain: "notion.so" },
      { name: "Markdown / MDX", domain: "mdxjs.com" },
    ],
  },
  {
    id: "cicd",
    title: "CI / CD",
    subtitle: "Ship it",
    options: [
      { name: "GitHub Actions", domain: "github.com" },
      { name: "Vercel Deploys", domain: "vercel.com" },
      { name: "CircleCI", domain: "circleci.com" },
      { name: "GitLab CI", domain: "gitlab.com" },
      { name: "Buildkite", domain: "buildkite.com" },
    ],
  },
]

function localLogoUrl(domain: string): string {
  const safe = domain.replace(/\./g, "-")
  return `/images/logos/${safe}.png`
}

function logoUrl(domain: string): string {
  return `https://logo.clearbit.com/${domain}?size=128`
}

function fallbackUrl(domain: string): string {
  return `https://www.google.com/s2/favicons?domain=${domain}&sz=128`
}

function proxyUrl(url: string): string {
  return `https://wsrv.nl/?url=${encodeURIComponent(url)}&w=256&h=256&fit=contain&output=png`
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
) {
  ctx.strokeStyle = "#1a1a2e"
  ctx.lineWidth = 2
  ctx.lineCap = "round"
  ctx.beginPath()
  ctx.moveTo(x1, y1)
  ctx.lineTo(x2, y2)
  ctx.stroke()

  const headLen = 12
  const angle = Math.atan2(y2 - y1, x2 - x1)
  ctx.fillStyle = "#1a1a2e"
  ctx.beginPath()
  ctx.moveTo(x2, y2)
  ctx.lineTo(
    x2 - headLen * Math.cos(angle - Math.PI / 6),
    y2 - headLen * Math.sin(angle - Math.PI / 6),
  )
  ctx.lineTo(
    x2 - headLen * Math.cos(angle + Math.PI / 6),
    y2 - headLen * Math.sin(angle + Math.PI / 6),
  )
  ctx.closePath()
  ctx.fill()
}

function fitText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (ctx.measureText(text).width <= maxWidth) return text
  let s = text
  while (s.length > 1 && ctx.measureText(s + "…").width > maxWidth) {
    s = s.slice(0, -1)
  }
  return s + "…"
}

export default function StackPicker() {
  const [selected, setSelected] = useState<Record<string, string>>({})
  const [gateOpen, setGateOpen] = useState(false)
  const [email, setEmail] = useState("")
  const [gateError, setGateError] = useState("")
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null)
  const [navScrolled, setNavScrolled] = useState(false)
  const gridRef = useRef<HTMLDivElement>(null)
  const stackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 8)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const toggleOption = useCallback((catId: string, name: string) => {
    setSelected((prev) => {
      if (prev[catId] === name) {
        const next = { ...prev }
        delete next[catId]
        return next
      }
      return { ...prev, [catId]: name }
    })
  }, [])

  const picks = CATEGORIES.flatMap((cat) => {
    const name = selected[cat.id]
    if (!name) return []
    const opt = cat.options.find((o) => o.name === name)
    return opt ? [{ cat, opt }] : []
  })

  const isMobile =
    typeof navigator !== "undefined" &&
    (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent) ||
      ((navigator as Navigator & { userAgentData?: { mobile: boolean } }).userAgentData?.mobile ?? false))

  const requireEmail = useCallback(
    (action: () => void) => {
      if (typeof localStorage !== "undefined" && localStorage.getItem("stackpicker.subscribed") === "1") {
        action()
        return
      }
      setPendingAction(() => action)
      setGateOpen(true)
    },
    [],
  )

  const handleGateSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
        setGateError("Please enter a valid email.")
        return
      }
      setGateError("")
      fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "stack-picker" }),
      }).catch(() => {})
      localStorage.setItem("stackpicker.subscribed", "1")
      setGateOpen(false)
      setTimeout(() => {
        if (pendingAction) pendingAction()
        setPendingAction(null)
      }, 0)
    },
    [email, pendingAction],
  )

  const loadOptionLogo = useCallback(
    async (opt: StackOption): Promise<HTMLImageElement | null> => {
      const tryLoad = async (url: string) => {
        try {
          const res = await fetch(url, { mode: "cors" })
          if (!res.ok) return null
          const blob = await res.blob()
          const obj = URL.createObjectURL(blob)
          return await new Promise<HTMLImageElement | null>((resolve) => {
            const img = new Image()
            img.onload = () => {
              URL.revokeObjectURL(obj)
              resolve(img)
            }
            img.onerror = () => {
              URL.revokeObjectURL(obj)
              resolve(null)
            }
            img.src = obj
          })
        } catch {
          return null
        }
      }
      return (
        (await tryLoad(proxyUrl(`https://logo.clearbit.com/${opt.domain}`))) ||
        (await tryLoad(proxyUrl(`https://www.google.com/s2/favicons?domain=${opt.domain}&sz=128`))) ||
        (await tryLoad(logoUrl(opt.domain))) ||
        (await tryLoad(fallbackUrl(opt.domain)))
      )
    },
    [],
  )

  const buildStackCanvas = useCallback(async () => {
    if (picks.length === 0) return null

    if (document.fonts?.ready) await document.fonts.ready

    const dpr = 2
    const cols = picks.length >= 6 ? 3 : picks.length >= 3 ? 2 : 1
    const rows = Math.ceil(picks.length / cols)
    const cardW = 460
    const cardH = 130
    const gap = 24
    const padX = 64
    const padTop = 180
    const padBottom = 100
    const W = padX * 2 + cols * cardW + (cols - 1) * gap
    const H = padTop + rows * cardH + (rows - 1) * gap + padBottom

    const canvas = document.createElement("canvas")
    canvas.width = W * dpr
    canvas.height = H * dpr
    const ctx = canvas.getContext("2d")!
    ctx.scale(dpr, dpr)

    ctx.fillStyle = "#f7f7f8"
    ctx.fillRect(0, 0, W, H)

    ctx.fillStyle = "#e5e7eb"
    for (let dx = 16; dx < W; dx += 32)
      for (let dy = 16; dy < H; dy += 32)
        ctx.fillRect(dx, dy, 1.5, 1.5)

    ctx.fillStyle = "#6b7280"
    ctx.font = '500 16px "JetBrains Mono", ui-monospace, monospace'
    ctx.fillText("YOUR STACK · 2026", padX, 70)

    ctx.fillStyle = "#1a1a2e"
    ctx.font = '800 64px "Inter", ui-sans-serif, system-ui, sans-serif'
    ctx.fillText("My 2026 Stack.", padX, 140)

    const imgs = await Promise.all(picks.map((p) => loadOptionLogo(p.opt)))

    picks.forEach((p, i) => {
      const c = i % cols
      const r = Math.floor(i / cols)
      const x = padX + c * (cardW + gap)
      const y = padTop + r * (cardH + gap)

      ctx.fillStyle = "rgba(15, 23, 42, 0.04)"
      roundRect(ctx, x, y + 3, cardW, cardH, 14)
      ctx.fill()

      ctx.fillStyle = "#ffffff"
      roundRect(ctx, x, y, cardW, cardH, 14)
      ctx.fill()
      ctx.strokeStyle = "#eceef2"
      ctx.lineWidth = 1.5
      roundRect(ctx, x, y, cardW, cardH, 14)
      ctx.stroke()

      const logoSize = 78
      const lx = x + 22
      const ly = y + (cardH - logoSize) / 2
      ctx.fillStyle = "#ffffff"
      roundRect(ctx, lx, ly, logoSize, logoSize, 10)
      ctx.fill()
      ctx.strokeStyle = "#eceef2"
      ctx.lineWidth = 1
      roundRect(ctx, lx, ly, logoSize, logoSize, 10)
      ctx.stroke()

      const img = imgs[i]
      if (img) {
        const inset = 10
        const maxW = logoSize - inset * 2
        const maxH = logoSize - inset * 2
        const ratio = Math.min(maxW / img.width, maxH / img.height)
        const w = img.width * ratio
        const h = img.height * ratio
        ctx.drawImage(img, lx + (logoSize - w) / 2, ly + (logoSize - h) / 2, w, h)
      } else {
        ctx.fillStyle = "#1a1a2e"
        ctx.font = '800 36px "Inter", ui-sans-serif, system-ui, sans-serif'
        ctx.textAlign = "center"
        ctx.textBaseline = "middle"
        ctx.fillText(p.opt.name[0], lx + logoSize / 2, ly + logoSize / 2 + 2)
        ctx.textAlign = "start"
        ctx.textBaseline = "alphabetic"
      }

      const tx = lx + logoSize + 22
      ctx.fillStyle = "#2563eb"
      ctx.font = '500 12px "JetBrains Mono", ui-monospace, monospace'
      ctx.fillText(p.cat.title.toUpperCase(), tx, y + 50)

      ctx.fillStyle = "#1a1a2e"
      ctx.font = '700 24px "Inter", ui-sans-serif, system-ui, sans-serif'
      ctx.fillText(p.opt.name, tx, y + 86)
    })

    ctx.fillStyle = "#6b7280"
    ctx.font = '500 13px "JetBrains Mono", ui-monospace, monospace'
    ctx.fillText(`${picks.length} LAYER${picks.length === 1 ? "" : "S"} · STACKPICKER.ORILUX.DEV`, padX, H - 40)

    return canvas
  }, [picks, loadOptionLogo])

  const buildDiagramCanvas = useCallback(async () => {
    const groupDefs = [
      { kind: "client" as const },
      { catIds: ["mobile"], label: "Mobile / App Platform" },
      { catIds: ["compute"], label: "Hosting / Compute" },
      { catIds: ["frontend", "styling"], label: "Frontend" },
      { catIds: ["backend"], label: "Backend Runtime" },
      { catIds: ["auth", "storage"], label: "Identity & Storage" },
      { catIds: ["email", "payments", "ai", "search", "cms"], label: "External Services" },
      { catIds: ["orm"], label: "Data Layer" },
      { catIds: ["database"], label: "Persistence" },
      { catIds: ["monitoring", "analytics", "webanalytics", "cicd"], label: "Observability & Delivery" },
    ]

    const rendered: { label: string; items: { cat?: Category; opt?: StackOption; synthetic?: boolean; title?: string; name?: string }[] }[] = []
    for (const g of groupDefs) {
      if (g.kind === "client") {
        rendered.push({
          label: "Entry",
          items: [{ synthetic: true, title: "Client", name: "User · Browser / App" }],
        })
        continue
      }
      const items: { cat: Category; opt: StackOption }[] = []
      for (const cid of g.catIds) {
        const cat = CATEGORIES.find((c) => c.id === cid)!
        const name = selected[cid]
        if (name) {
          const opt = cat.options.find((o) => o.name === name)
          if (opt) items.push({ cat, opt })
        }
      }
      if (items.length) rendered.push({ label: g.label, items })
    }
    if (rendered.length <= 1) return null

    if (document.fonts?.ready) await document.fonts.ready

    const dpr = 2
    const cardW = 320
    const cardH = 130
    const cardGap = 32
    const rowGap = 90
    const padX = 100
    const padTop = 200
    const padBottom = 120

    const maxRowW = Math.max(...rendered.map((r) => r.items.length * cardW + (r.items.length - 1) * cardGap))
    const W = Math.max(1400, maxRowW + padX * 2)
    const H = padTop + rendered.length * cardH + (rendered.length - 1) * rowGap + padBottom

    const canvas = document.createElement("canvas")
    canvas.width = W * dpr
    canvas.height = H * dpr
    const ctx = canvas.getContext("2d")!
    ctx.scale(dpr, dpr)

    ctx.fillStyle = "#f7f7f8"
    ctx.fillRect(0, 0, W, H)

    ctx.fillStyle = "#e5e7eb"
    for (let dx = 16; dx < W; dx += 32)
      for (let dy = 16; dy < H; dy += 32)
        ctx.fillRect(dx, dy, 1.5, 1.5)

    ctx.fillStyle = "#6b7280"
    ctx.font = '500 16px "JetBrains Mono", ui-monospace, monospace'
    ctx.fillText("SYSTEM DESIGN · ARCHITECTURE", padX, 80)

    ctx.fillStyle = "#1a1a2e"
    ctx.font = '800 64px "Inter", ui-sans-serif, system-ui, sans-serif'
    ctx.fillText("My 2026 Stack.", padX, 150)

    const logoImgs = new Map<string, HTMLImageElement>()
    const loadJobs: Promise<void>[] = []
    for (const row of rendered)
      for (const item of row.items)
        if (!item.synthetic && item.opt)
          loadJobs.push(
            loadOptionLogo(item.opt).then((img) => {
              if (img) logoImgs.set(item.opt!.name, img)
            }),
          )
    await Promise.all(loadJobs)

    const rowMidpoints: { x: number; top: number; bottom: number }[] = []

    rendered.forEach((row, i) => {
      const rowY = padTop + i * (cardH + rowGap)
      const rowW = row.items.length * cardW + (row.items.length - 1) * cardGap
      const startX = (W - rowW) / 2

      ctx.fillStyle = "#6b7280"
      ctx.font = '500 12px "JetBrains Mono", ui-monospace, monospace'
      ctx.fillText(row.label.toUpperCase(), startX, rowY - 14)

      row.items.forEach((item, j) => {
        const x = startX + j * (cardW + cardGap)
        const y = rowY

        ctx.fillStyle = "rgba(15, 23, 42, 0.04)"
        roundRect(ctx, x, y + 3, cardW, cardH, 14)
        ctx.fill()

        ctx.fillStyle = "#ffffff"
        roundRect(ctx, x, y, cardW, cardH, 14)
        ctx.fill()
        ctx.strokeStyle = "#eceef2"
        ctx.lineWidth = 1.5
        roundRect(ctx, x, y, cardW, cardH, 14)
        ctx.stroke()

        const tile = 78
        const lx = x + 22
        const ly = y + (cardH - tile) / 2

        if (item.synthetic) {
          ctx.fillStyle = "#2563eb"
          roundRect(ctx, lx, ly, tile, tile, 10)
          ctx.fill()
          ctx.fillStyle = "#ffffff"
          ctx.font = '800 36px "Inter", ui-sans-serif, system-ui, sans-serif'
          ctx.textAlign = "center"
          ctx.textBaseline = "middle"
          ctx.fillText("U", lx + tile / 2, ly + tile / 2)
          ctx.textAlign = "start"
          ctx.textBaseline = "alphabetic"

          ctx.fillStyle = "#2563eb"
          ctx.font = '500 12px "JetBrains Mono", ui-monospace, monospace'
          ctx.fillText("ENTRY POINT", lx + tile + 22, y + 50)
          ctx.fillStyle = "#1a1a2e"
          ctx.font = '700 22px "Inter", ui-sans-serif, system-ui, sans-serif'
          const nameMax = cardW - (tile + 22 + 22) - 16
          ctx.fillText(fitText(ctx, item.name ?? "", nameMax), lx + tile + 22, y + 86)
          return
        }

        ctx.fillStyle = "#ffffff"
        roundRect(ctx, lx, ly, tile, tile, 10)
        ctx.fill()
        ctx.strokeStyle = "#eceef2"
        ctx.lineWidth = 1
        roundRect(ctx, lx, ly, tile, tile, 10)
        ctx.stroke()

        const img = item.opt ? logoImgs.get(item.opt.name) : null
        if (img) {
          const inset = 10
          const maxW = tile - inset * 2
          const maxH = tile - inset * 2
          const ratio = Math.min(maxW / img.width, maxH / img.height)
          const iw = img.width * ratio
          const ih = img.height * ratio
          ctx.drawImage(img, lx + (tile - iw) / 2, ly + (tile - ih) / 2, iw, ih)
        } else {
          ctx.fillStyle = "#1a1a2e"
          ctx.font = '800 32px "Inter", ui-sans-serif, system-ui, sans-serif'
          ctx.textAlign = "center"
          ctx.textBaseline = "middle"
          ctx.fillText(item.opt?.name[0] ?? "?", lx + tile / 2, ly + tile / 2 + 2)
          ctx.textAlign = "start"
          ctx.textBaseline = "alphabetic"
        }

        ctx.fillStyle = "#2563eb"
        ctx.font = '500 12px "JetBrains Mono", ui-monospace, monospace'
        ctx.fillText((item.cat?.title ?? "").toUpperCase(), lx + tile + 22, y + 50)

        ctx.fillStyle = "#1a1a2e"
        ctx.font = '700 22px "Inter", ui-sans-serif, system-ui, sans-serif'
        const nameMax = cardW - (tile + 22 + 22) - 16
        ctx.fillText(fitText(ctx, item.opt?.name ?? "", nameMax), lx + tile + 22, y + 86)
      })

      rowMidpoints.push({ x: W / 2, top: rowY, bottom: rowY + cardH })
    })

    for (let i = 0; i < rowMidpoints.length - 1; i++) {
      drawArrow(ctx, rowMidpoints[i].x, rowMidpoints[i].bottom + 8, rowMidpoints[i + 1].x, rowMidpoints[i + 1].top - 8)
    }

    ctx.fillStyle = "#6b7280"
    ctx.font = '500 13px "JetBrains Mono", ui-monospace, monospace'
    ctx.fillText(`${rendered.length} LAYERS · STACKPICKER.ORILUX.DEV`, padX, H - 50)

    return canvas
  }, [selected, loadOptionLogo])

  const flashBtn = useCallback((btn: HTMLElement, msg: string) => {
    const old = btn.textContent
    btn.textContent = msg
    setTimeout(() => (btn.textContent = old), 1400)
  }, [])

  const canvasToBlob = useCallback((canvas: HTMLCanvasElement) => {
    return new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"))
  }, [])

  const saveImage = useCallback(
    async (canvas: HTMLCanvasElement, filename: string) => {
      const blob = await canvasToBlob(canvas)
      if (!blob) return false
      if (isMobile) {
        try {
          const file = new File([blob], filename, { type: "image/png" })
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({ files: [file], title: "My 2026 Stack" })
            return true
          }
        } catch {}
      }
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = filename
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
      return true
    },
    [canvasToBlob, isMobile],
  )

  const buildPrompt = useCallback((): string | null => {
    const lines = picks.map((p) => `- ${p.cat.title}: ${p.opt.name}`)
    if (lines.length === 0) return null
    return `Use the following tech stack to design the system architecture. Explain how the pieces connect, what each one is responsible for, and any tradeoffs or gotchas I should know about.\n\n${lines.join("\n")}`
  }, [picks])

  const handleDownloadPNG = useCallback(() => {
    requireEmail(async () => {
      const btn = document.getElementById("download-png")!
      const canvas = await buildStackCanvas()
      if (!canvas) return flashBtn(btn, "Pick something first")
      await saveImage(canvas, "my-stack.png")
      flashBtn(btn, "Downloaded ✓")
    })
  }, [requireEmail, buildStackCanvas, saveImage, flashBtn])

  const handleDownloadDiagram = useCallback(() => {
    requireEmail(async () => {
      const btn = document.getElementById("download-diagram")!
      btn.textContent = "Rendering…"
      const canvas = await buildDiagramCanvas()
      if (!canvas) {
        btn.textContent = "Download diagram"
        return flashBtn(btn, "Pick more first")
      }
      await saveImage(canvas, "my-stack-diagram.png")
      btn.textContent = "Download diagram"
      flashBtn(btn, "Saved ✓")
    })
  }, [requireEmail, buildDiagramCanvas, saveImage, flashBtn])

  const handleCopyPrompt = useCallback(() => {
    requireEmail(async () => {
      const btn = document.getElementById("copy-prompt")!
      const prompt = buildPrompt()
      if (!prompt) return flashBtn(btn, "Pick something first")
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(prompt)
        } else {
          const ta = document.createElement("textarea")
          ta.value = prompt
          ta.setAttribute("readonly", "")
          ta.style.position = "fixed"
          ta.style.top = "0"
          ta.style.left = "0"
          ta.style.opacity = "0"
          ta.style.pointerEvents = "none"
          document.body.appendChild(ta)
          const range = document.createRange()
          range.selectNodeContents(ta)
          const sel = window.getSelection()
          sel?.removeAllRanges()
          sel?.addRange(range)
          ta.setSelectionRange(0, prompt.length)
          document.execCommand("copy")
          document.body.removeChild(ta)
        }
        flashBtn(btn, "Copied prompt ✓")
      } catch {
        flashBtn(btn, "Copy failed")
      }
    })
  }, [requireEmail, flashBtn, buildPrompt])

  const handleReset = useCallback(() => {
    setSelected({})
  }, [])

  return (
    <>
      {gateOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-6"
          style={{ background: "rgba(15, 23, 42, 0.5)", backdropFilter: "blur(6px)" }}
          onClick={() => {
            if (gateOpen) {
              setGateOpen(false)
              setPendingAction(null)
              setGateError("")
            }
          }}
        >
          <div
            className="w-full max-w-[460px] rounded-2xl border border-[var(--tdd-border)] p-8 shadow-xl"
            style={{ background: "var(--tdd-surface)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em]"
              style={{ color: "var(--tdd-blue)", fontFamily: "var(--tdd-mono)" }}
            >
              Subscribe · Unlock
            </div>
            <h2 className="m-0 mb-2 text-2xl font-extrabold leading-tight tracking-tight" style={{ color: "var(--tdd-ink)" }}>
              Unlock the full set of tools
            </h2>
            <p className="mb-5 text-[15px] leading-relaxed" style={{ color: "var(--tdd-ink-3)" }}>
              Subscribe for full access to all my tools. You&apos;ll get my weekly newsletter too.
            </p>
            <form onSubmit={handleGateSubmit} className="grid gap-3">
              <input
                type="email"
                required
                autoComplete="email"
                placeholder="you@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="gate-input w-full rounded-[var(--tdd-r)] border-[1.5px] px-3.5 py-3 text-[15px] outline-none transition-[border-color,box-shadow] duration-100"
                style={{
                  background: "var(--tdd-surface)",
                  borderColor: "var(--tdd-border-strong)",
                  color: "var(--tdd-ink)",
                  fontFamily: "var(--tdd-sans)",
                }}
              />
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-1.5 rounded-[var(--tdd-r)] px-5 py-3 text-[15px] font-semibold text-white transition-all duration-100 hover:opacity-90"
                style={{
                  background: "var(--tdd-blue)",
                  fontFamily: "var(--tdd-sans)",
                }}
              >
                Unlock downloads
                <span aria-hidden="true">→</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setGateOpen(false)
                  setPendingAction(null)
                  setGateError("")
                }}
                className="cursor-pointer border-0 bg-transparent p-1.5 text-[13px]"
                style={{ color: "var(--tdd-ink-3)", fontFamily: "var(--tdd-sans)" }}
              >
                Not now
              </button>
              {gateError && (
                <div className="text-[14px]" style={{ color: "var(--tdd-red)", fontFamily: "var(--tdd-sans)" }}>
                  {gateError}
                </div>
              )}
            </form>
            <p
              className="m-0 mt-4 text-center text-[11.5px] leading-relaxed"
              style={{ color: "var(--tdd-ink-4)", fontFamily: "var(--tdd-sans)" }}
            >
              By continuing you agree to the{" "}
              <a href="https://www.beehiiv.com/tou" target="_blank" rel="noopener" className="underline">
                Terms
              </a>{" "}
              &amp;{" "}
              <a href="https://www.beehiiv.com/privacy" target="_blank" rel="noopener" className="underline">
                Privacy Policy
              </a>
              .
            </p>
          </div>
        </div>
      )}

      <nav
        className={`sticky top-0 z-30 transition-shadow duration-200 ${
          navScrolled ? "shadow-sm" : ""
        }`}
        style={{ background: "rgba(247, 247, 248, 0.92)", backdropFilter: "saturate(160%) blur(14px)" }}
      >
        <div className="mx-auto flex h-14 max-w-[1800px] items-center justify-between px-8">
          <Link href="/" className="flex items-center gap-2.5 text-[15px] font-semibold no-underline" style={{ color: "var(--tdd-ink)" }}>
            <span
              className="flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold text-white"
              style={{ background: "var(--tdd-blue)" }}
            >
              O
            </span>
            Ori Lux
          </Link>
          <div className="flex items-center gap-6 text-sm" style={{ color: "var(--tdd-ink-3)" }}>
            <Link href="/#tools" className="no-underline hover:text-[var(--tdd-ink)]">
              Tools
            </Link>
            <Link
              href="/#newsletter"
              className="rounded-[var(--tdd-r)] px-3.5 py-1.5 text-sm font-semibold text-white no-underline"
              style={{ background: "var(--tdd-blue)" }}
            >
              Newsletter
            </Link>
          </div>
        </div>
      </nav>

      <header
        className="relative z-10 mx-auto w-full max-w-[1800px] px-8"
        style={{ paddingTop: "clamp(40px, 6vw, 72px)", paddingBottom: "clamp(24px, 4vw, 40px)" }}
      >
        <div
          className="mb-3.5 flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em]"
          style={{ color: "var(--tdd-ink-3)", fontFamily: "var(--tdd-mono)" }}
        >
          <span className="inline-block h-px w-5" style={{ background: "var(--tdd-ink-4)" }}></span>
          Tool · Fig A
        </div>
        <h1
          className="m-0 mb-3.5 font-extrabold leading-tight tracking-tight"
          style={{ fontSize: "clamp(40px, 5.5vw, 64px)" }}
        >
          Pick a <span style={{ color: "var(--tdd-blue)" }}>stack</span>. Ship it.
        </h1>
        <p className="m-0 max-w-[62ch] text-lg leading-relaxed" style={{ color: "var(--tdd-ink-3)" }}>
          Click through each layer to build your 2026 dev stack. Export a clean stack diagram or a ready-to-paste prompt.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <span className="rounded-[var(--tdd-r)] px-3 py-1.5 text-[13px] font-semibold" style={{ background: "var(--tdd-blue-50)", color: "var(--tdd-blue-700)" }}>
            Single click to select
          </span>
          <span className="rounded-[var(--tdd-r)] px-3 py-1.5 text-[13px] font-semibold" style={{ background: "#f3e8ff", color: "#6b21a8" }}>
            Click again to deselect
          </span>
          <span className="rounded-[var(--tdd-r)] px-3 py-1.5 text-[13px] font-medium" style={{ background: "var(--tdd-surface-hover)", color: "var(--tdd-ink-3)" }}>
            Picks appear in the bottom bar
          </span>
        </div>
      </header>

      <main
        ref={gridRef}
        className="relative z-10 mx-auto w-full max-w-[1800px] px-8 pb-56"
        style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))", gap: "2rem" }}
      >
        {CATEGORIES.map((cat) => (
          <section
            key={cat.id}
            className="col flex flex-col rounded-3xl border p-6"
            style={{
              background: "var(--tdd-surface)",
              borderColor: "var(--tdd-border)",
              boxShadow: "var(--tdd-shadow-1)",
            }}
          >
            <div className="sticky top-0 pb-4" style={{ borderBottom: "1px solid var(--tdd-border)" }}>
              <div className="text-lg font-bold tracking-tight" style={{ color: "var(--tdd-ink)" }}>
                {cat.title}
              </div>
              <div className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.12em]" style={{ color: "var(--tdd-ink-3)", fontFamily: "var(--tdd-mono)" }}>
                {cat.subtitle}
              </div>
            </div>
            <div className="mt-4 space-y-2.5">
              {cat.options.map((opt) => {
                const isSelected = selected[cat.id] === opt.name
                return (
                  <button
                    key={opt.name}
                    onClick={() => toggleOption(cat.id, opt.name)}
                    className={`pill flex w-full items-center gap-4 rounded-2xl px-4 py-3.5 text-left transition-all duration-150 ${
                      isSelected
                        ? "border-blue-500 bg-blue-50 shadow-[0_0_0_3px_var(--tdd-blue-50)]"
                        : "border-[var(--tdd-border-strong)] bg-[var(--tdd-surface)] hover:bg-[var(--tdd-surface-hover)] hover:border-[var(--tdd-ink-4)]"
                    }`}
                    style={{ borderWidth: "1.5px" }}
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border bg-white p-1" style={{ borderColor: "var(--tdd-border)" }}>
                      <img
                        src={localLogoUrl(opt.domain)}
                        onError={(e) => {
                          const t = e.currentTarget
                          t.onerror = null
                          t.src = logoUrl(opt.domain)
                        }}
                        alt={opt.name}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <span className={`flex-1 text-base font-semibold ${isSelected ? "text-blue-700" : ""}`} style={{ color: isSelected ? "var(--tdd-blue-700)" : "var(--tdd-ink)" }}>
                      {opt.name}
                    </span>
                    <span
                      className="check text-2xl leading-none transition-all duration-150"
                      style={{
                        color: "var(--tdd-blue)",
                        opacity: isSelected ? 1 : 0,
                        transform: isSelected ? "scale(1)" : "scale(0.7)",
                      }}
                    >
                      ●
                    </span>
                  </button>
                )
              })}
            </div>
          </section>
        ))}
      </main>

      <footer
        className="fixed bottom-0 left-0 right-0 z-20 border-t px-8 py-4"
        style={{
          background: "rgba(247, 247, 248, 0.92)",
          backdropFilter: "saturate(160%) blur(14px)",
          borderTopColor: "var(--tdd-border)",
        }}
      >
        <div className="mx-auto flex max-w-[1800px] items-center gap-6">
          <div className="min-w-[280px] flex-1">
            <div className="text-[11px] font-medium uppercase tracking-[0.16em]" style={{ color: "var(--tdd-ink-3)", fontFamily: "var(--tdd-mono)" }}>
              Your stack
            </div>
            <div ref={stackRef} className="mt-2 flex flex-nowrap gap-3 overflow-x-auto pb-1">
              {picks.length === 0 ? (
                <span className="text-sm" style={{ color: "var(--tdd-ink-3)" }}>
                  Nothing picked yet — start clicking.
                </span>
              ) : (
                picks.map(({ cat, opt }) => (
                  <div
                    key={cat.id}
                    className="chip flex shrink-0 items-center gap-3 rounded-2xl pl-2 pr-4 py-2"
                    style={{
                      background: "var(--tdd-surface)",
                      border: "1px solid var(--tdd-border-strong)",
                      boxShadow: "var(--tdd-shadow-1)",
                    }}
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border bg-white p-0.5" style={{ borderColor: "var(--tdd-border)" }}>
                      <img
                        src={localLogoUrl(opt.domain)}
                        onError={(e) => {
                          const t = e.currentTarget
                          t.onerror = null
                          t.src = logoUrl(opt.domain)
                        }}
                        alt={opt.name}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="leading-tight">
                      <div className="text-[10px] uppercase tracking-[0.14em]" style={{ color: "var(--tdd-ink-3)", fontFamily: "var(--tdd-mono)" }}>
                        {cat.title}
                      </div>
                      <div className="text-sm font-semibold" style={{ color: "var(--tdd-ink)" }}>
                        {opt.name}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
          <div id="actions" className="flex shrink-0 items-center gap-2">
            <button
              id="copy-prompt"
              onClick={handleCopyPrompt}
              className="rounded-[var(--tdd-r)] px-4 py-2.5 text-[14px] font-semibold text-white shadow-sm transition-all duration-100 hover:opacity-90 active:translate-y-px"
              style={{ background: "var(--tdd-blue)", border: "1.5px solid var(--tdd-blue)" }}
            >
              Copy prompt
            </button>
            <button
              id="download-png"
              onClick={handleDownloadPNG}
              className="rounded-[var(--tdd-r)] border-[1.5px] px-4 py-2.5 text-[14px] font-semibold transition-all duration-100 hover:bg-[var(--tdd-surface-hover)] active:translate-y-px"
              style={{
                background: "var(--tdd-surface)",
                borderColor: "var(--tdd-border-strong)",
                color: "var(--tdd-ink)",
              }}
            >
              Download PNG
            </button>
            <button
              id="download-diagram"
              onClick={handleDownloadDiagram}
              className="rounded-[var(--tdd-r)] border-[1.5px] px-4 py-2.5 text-[14px] font-semibold transition-all duration-100 hover:bg-[var(--tdd-surface-hover)] active:translate-y-px"
              style={{
                background: "var(--tdd-surface)",
                borderColor: "var(--tdd-border-strong)",
                color: "var(--tdd-ink)",
              }}
            >
              Download diagram
            </button>
            <button
              id="reset"
              onClick={handleReset}
              className="rounded-[var(--tdd-r)] border-[1.5px] px-4 py-2.5 text-[14px] font-semibold transition-all duration-100 hover:bg-[var(--tdd-surface-hover)] active:translate-y-px"
              style={{
                background: "var(--tdd-surface)",
                borderColor: "var(--tdd-border-strong)",
                color: "var(--tdd-ink)",
              }}
            >
              Reset
            </button>
          </div>
        </div>
      </footer>
    </>
  )
}
