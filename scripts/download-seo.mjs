import { writeFileSync } from "fs"
import { join } from "path"

const SEO_DIR = join(import.meta.dirname, "..", "public", "seo")

const assets = [
  { url: "https://www.arjaythedev.com/favicon.ico", name: "favicon.ico" },
  { url: "https://www.arjaythedev.com/favicon-16x16.png", name: "favicon-16x16.png" },
  { url: "https://www.arjaythedev.com/favicon-32x32.png", name: "favicon-32x32.png" },
  { url: "https://www.arjaythedev.com/apple-touch-icon.png", name: "apple-touch-icon.png" },
]

async function main() {
  for (const asset of assets) {
    try {
      const res = await fetch(asset.url, { signal: AbortSignal.timeout(8000) })
      if (!res.ok) {
        console.log(`FAIL: ${asset.url}`)
        continue
      }
      const buf = Buffer.from(await res.arrayBuffer())
      writeFileSync(join(SEO_DIR, asset.name), buf)
      console.log(`OK: ${asset.name}`)
    } catch {
      console.log(`FAIL: ${asset.url}`)
    }
  }
}

main()
