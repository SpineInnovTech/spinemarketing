import { useEffect, useRef, useState, type DependencyList } from "react"

/** Client-side replacement for async server-component data loading. */
export function useAsyncData<T>(load: () => Promise<T>, deps: DependencyList) {
  const loadRef = useRef(load)
  loadRef.current = load
  const [state, setState] = useState<{ data: T | undefined; error: unknown; loading: boolean }>({
    data: undefined,
    error: undefined,
    loading: true,
  })

  useEffect(() => {
    let cancelled = false
    setState((s) => ({ ...s, loading: true, error: undefined }))
    loadRef.current().then(
      (data) => !cancelled && setState({ data, error: undefined, loading: false }),
      (error) => {
        console.error("[content] load failed", error)
        if (!cancelled) setState({ data: undefined, error, loading: false })
      },
    )
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return state
}
