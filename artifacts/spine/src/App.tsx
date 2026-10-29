import { Component, useEffect, type ComponentType, type ReactNode } from "react"
import { Redirect, Route, Switch, useLocation, useParams, useSearch, Router as WouterRouter } from "wouter"

import { metadata as rootMetadata, RootLayout } from "@/app/layout"
import EnterLayout, { metadata as enterMetadata } from "@/app/(enter)/layout"
import NotFound, { metadata as notFoundMetadata } from "@/app/not-found"
import { applyMetadata, mergeMetadata, type Metadata } from "@/lib/next-compat/metadata"
import { NotFoundSignal, RedirectSignal } from "@/lib/next-compat/navigation"
import { INTERNAL_REDIRECTS, externalRedirectFor } from "@/lib/redirects"

type PageModule = {
  default: ComponentType<any>
  metadata?: Metadata
  generateMetadata?: (props: { params: Promise<Record<string, string>> }) => Metadata | Promise<Metadata>
}

// File-system routes from the original Next.js app/ directory.
const pageModules = import.meta.glob<PageModule>("./app/**/page.tsx", { eager: true })

type RouteDef = { path: string; mod: PageModule; group: string | null; dynamic: number }

const routes: RouteDef[] = Object.entries(pageModules)
  .map(([file, mod]) => {
    const segments = file.replace(/^\.\/app\//, "").split("/").slice(0, -1)
    if (segments.some((s) => s.startsWith("_"))) return null
    const groupSeg = segments.find((s) => /^\(.+\)$/.test(s)) ?? null
    const visible = segments
      .filter((s) => !/^\(.+\)$/.test(s))
      .map((s) => s.replace(/^\[(.+)\]$/, ":$1"))
    return {
      path: "/" + visible.join("/"),
      mod,
      group: groupSeg,
      dynamic: visible.filter((s) => s.startsWith(":")).length,
    }
  })
  .filter((r): r is RouteDef => r !== null)
  .sort((a, b) => a.dynamic - b.dynamic || b.path.length - a.path.length)

function PageMetadata({ mod, group, params }: { mod: PageModule; group: string | null; params: Record<string, string> }) {
  const key = JSON.stringify(params)
  useEffect(() => {
    let cancelled = false
    const base = group === "(enter)" ? enterMetadata : undefined
    Promise.resolve(
      mod.generateMetadata ? mod.generateMetadata({ params: Promise.resolve(params) }) : mod.metadata,
    )
      .then((meta) => {
        if (!cancelled) applyMetadata(rootMetadata, mergeMetadata(base, meta))
      })
      .catch((err) => console.error("[metadata]", err))
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mod, group, key])
  return null
}

function PageRoute({ def }: { def: RouteDef }) {
  const params = useParams() as Record<string, string>
  const search = useSearch()
  const Page = def.mod.default
  const page = (
    <>
      <PageMetadata mod={def.mod} group={def.group} params={params} />
      <Page
        params={Promise.resolve(params)}
        searchParams={Promise.resolve(Object.fromEntries(new URLSearchParams(search)))}
      />
    </>
  )
  return def.group === "(enter)" ? <EnterLayout>{page}</EnterLayout> : page
}

function NotFoundPage() {
  useEffect(() => {
    applyMetadata(rootMetadata, notFoundMetadata)
  }, [])
  return <NotFound />
}

/** Catches notFound()/redirect() thrown by pages, like Next's segment boundaries. */
class SignalBoundary extends Component<{ children: ReactNode; resetKey: string }, { signal: Error | null }> {
  state = { signal: null as Error | null }
  static getDerivedStateFromError(error: unknown) {
    if (error instanceof NotFoundSignal || error instanceof RedirectSignal) return { signal: error }
    throw error
  }
  componentDidUpdate(prev: { resetKey: string }) {
    if (prev.resetKey !== this.props.resetKey && this.state.signal) this.setState({ signal: null })
  }
  render() {
    const { signal } = this.state
    if (signal instanceof RedirectSignal) return <Redirect to={signal.to} replace />
    if (signal instanceof NotFoundSignal) return <NotFoundPage />
    return this.props.children
  }
}

function ExternalRedirect({ to }: { to: string }) {
  useEffect(() => {
    window.location.replace(to)
  }, [to])
  return null
}

function ScrollManager() {
  const [location] = useLocation()
  useEffect(() => {
    if (window.location.hash) {
      document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [location])
  return null
}

function AppRoutes() {
  const [location] = useLocation()
  const search = useSearch()

  const normalized = location.replace(/\/+$/, "") || "/"
  const internal = INTERNAL_REDIRECTS[normalized]
  if (internal) return <Redirect to={internal + (search ? `?${search}` : "")} replace />

  if (import.meta.env.PROD) {
    const target = externalRedirectFor(location, search ? `?${search}` : "")
    if (target) return <ExternalRedirect to={target} />
  }

  return (
    <SignalBoundary resetKey={location}>
      <Switch>
        {routes.map((def) => (
          <Route key={def.path} path={def.path}>
            <PageRoute def={def} />
          </Route>
        ))}
        <Route component={NotFoundPage} />
      </Switch>
    </SignalBoundary>
  )
}

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <RootLayout>
        <ScrollManager />
        <AppRoutes />
      </RootLayout>
    </WouterRouter>
  )
}

export default App
