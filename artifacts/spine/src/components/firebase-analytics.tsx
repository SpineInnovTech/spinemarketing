
import { useEffect } from "react"

export function FirebaseAnalytics() {
  useEffect(() => {
    // Load Firebase analytics with error handling
    // Skip analytics entirely in development builds.
    if (import.meta.env.DEV) return
    import("@/lib/firebase").catch((error) => {
      console.debug("Analytics module load deferred or failed:", error)
    })
  }, [])
  return null
}
