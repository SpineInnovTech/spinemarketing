import { useMemo } from "react"
import { useLocation, useParams as useWouterParams, useSearch } from "wouter"

export class NotFoundSignal extends Error {
  constructor() {
    super("NEXT_NOT_FOUND")
  }
}

export class RedirectSignal extends Error {
  constructor(public to: string) {
    super(`NEXT_REDIRECT:${to}`)
  }
}

/** Throws during render; caught by the route boundary in App.tsx. */
export function notFound(): never {
  throw new NotFoundSignal()
}

export function redirect(to: string): never {
  throw new RedirectSignal(to)
}

export const permanentRedirect = redirect

export function usePathname(): string {
  const [location] = useLocation()
  return location
}

export function useSearchParams(): URLSearchParams {
  const search = useSearch()
  return useMemo(() => new URLSearchParams(search), [search])
}

export function useParams<T extends Record<string, string> = Record<string, string>>(): T {
  return useWouterParams() as unknown as T
}

export function useRouter() {
  const [, navigate] = useLocation()
  return useMemo(
    () => ({
      push: (href: string) => navigate(href),
      replace: (href: string) => navigate(href, { replace: true }),
      back: () => window.history.back(),
      forward: () => window.history.forward(),
      refresh: () => {},
      prefetch: (_href: string) => {},
    }),
    [navigate],
  )
}
