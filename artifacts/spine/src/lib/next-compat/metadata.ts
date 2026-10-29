import { absoluteUrl, publicSiteUrl } from "@/lib/site-url"

type OgImage = string | { url: string; width?: number; height?: number; alt?: string }

export type Metadata = {
  metadataBase?: URL
  title?: string | { default?: string; template?: string; absolute?: string }
  description?: string
  alternates?: { canonical?: string; types?: Record<string, string> }
  robots?: { index?: boolean; follow?: boolean } | string
  icons?: unknown
  openGraph?: {
    title?: string
    description?: string
    siteName?: string
    type?: string
    url?: string
    publishedTime?: string
    modifiedTime?: string
    images?: OgImage[]
  }
  twitter?: { card?: string; title?: string; description?: string; images?: string[] }
  [key: string]: unknown
}

export namespace MetadataRoute {
  export type Sitemap = Array<{
    url: string
    lastModified?: string | Date
    changeFrequency?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never"
    priority?: number
  }>
  export type Robots = {
    rules: { userAgent?: string | string[]; allow?: string | string[]; disallow?: string | string[] }
    sitemap?: string | string[]
  }
}

/** Shallow Next-style merge: later segments override earlier ones per top-level key. */
export function mergeMetadata(...parts: Array<Metadata | undefined>): Metadata {
  return Object.assign({}, ...parts.filter(Boolean))
}

function resolveTitle(root: Metadata, page: Metadata): string {
  const t = page.title
  const fallback = typeof root.title === "object" ? root.title.default ?? "" : root.title ?? ""
  const template = typeof root.title === "object" ? root.title.template ?? "%s" : "%s"
  if (!t || t === root.title) return fallback
  if (typeof t === "string") return template.replace("%s", t)
  if (t.absolute) return t.absolute
  if (t.default) return t.default
  return fallback
}

function abs(url: string) {
  return /^https?:\/\//.test(url) ? url : absoluteUrl(url)
}

function setMeta(attr: "name" | "property", key: string, value?: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!value) {
    el?.remove()
    return
  }
  if (!el) {
    el = document.createElement("meta")
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute("content", value)
}

function setLink(rel: string, href?: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!href) {
    el?.remove()
    return
  }
  if (!el) {
    el = document.createElement("link")
    el.rel = rel
    document.head.appendChild(el)
  }
  el.href = href
}

export function applyMetadata(root: Metadata, page: Metadata) {
  const merged = mergeMetadata(root, page)
  const title = resolveTitle(root, page)
  document.title = title
  setMeta("name", "description", merged.description)

  const canonical = merged.alternates?.canonical
  setLink("canonical", canonical ? (canonical === "/" ? publicSiteUrl : abs(canonical)) : undefined)

  const robots = merged.robots
  setMeta(
    "name",
    "robots",
    typeof robots === "string"
      ? robots
      : robots
        ? `${robots.index === false ? "noindex" : "index"}, ${robots.follow === false ? "nofollow" : "follow"}`
        : undefined,
  )

  const og = merged.openGraph ?? {}
  setMeta("property", "og:title", og.title ?? title)
  setMeta("property", "og:description", og.description ?? merged.description)
  setMeta("property", "og:site_name", og.siteName)
  setMeta("property", "og:type", og.type ?? "website")
  setMeta("property", "og:url", og.url ?? (canonical ? abs(canonical) : undefined))
  const img = og.images?.[0]
  const imgUrl = typeof img === "string" ? img : img?.url
  setMeta("property", "og:image", imgUrl ? abs(imgUrl) : undefined)
  setMeta("property", "og:image:width", typeof img === "object" && img.width ? String(img.width) : undefined)
  setMeta("property", "og:image:height", typeof img === "object" && img.height ? String(img.height) : undefined)
  setMeta("property", "og:image:alt", typeof img === "object" ? img.alt : undefined)
  setMeta("property", "article:published_time", og.publishedTime)
  setMeta("property", "article:modified_time", og.modifiedTime)

  const tw = merged.twitter ?? {}
  setMeta("name", "twitter:card", tw.card ?? "summary_large_image")
  setMeta("name", "twitter:title", tw.title ?? og.title ?? title)
  setMeta("name", "twitter:description", tw.description ?? og.description ?? merged.description)
  const twImg = tw.images?.[0] ?? imgUrl
  setMeta("name", "twitter:image", twImg ? abs(twImg) : undefined)
}
