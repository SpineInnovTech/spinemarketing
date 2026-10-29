import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from "react"
import { Link as WouterLink } from "wouter"

type Url = string | { pathname?: string; query?: Record<string, string>; hash?: string }

export type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: Url
  prefetch?: boolean | null
  replace?: boolean
  scroll?: boolean
  shallow?: boolean
  passHref?: boolean
  legacyBehavior?: boolean
  locale?: string | false
  children?: ReactNode
}

function toHref(href: Url): string {
  if (typeof href === "string") return href
  const qs = href.query ? `?${new URLSearchParams(href.query).toString()}` : ""
  const hash = href.hash ? (href.hash.startsWith("#") ? href.hash : `#${href.hash}`) : ""
  return `${href.pathname ?? ""}${qs}${hash}`
}

function isClientRoutable(href: string) {
  return href.startsWith("/") && !href.startsWith("//") && !href.includes("#")
}

/** Drop-in replacement for next/link backed by wouter for in-app paths. */
const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { href, prefetch: _p, replace, scroll: _s, shallow: _sh, passHref: _ph, legacyBehavior: _lb, locale: _l, children, ...rest },
  ref,
) {
  const url = toHref(href)
  if (isClientRoutable(url) && !rest.target && !rest.download) {
    return (
      <WouterLink href={url} replace={replace} ref={ref} {...rest}>
        {children}
      </WouterLink>
    )
  }
  return (
    <a href={url} ref={ref} {...rest}>
      {children}
    </a>
  )
})

export default Link
