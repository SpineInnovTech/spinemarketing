"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { MotionConfig, useReducedMotion } from "framer-motion"

/**
 * Site-wide motion preference. With `reducedMotion="user"`, every framer-motion
 * component below drops transform and layout animations (entrances, hover
 * lifts) when the visitor has "Reduce motion" turned on. Opacity and colour
 * changes still apply, so content still appears.
 *
 * Attribute animations (an SVG gradient's x1/x2, for example) and scroll-linked
 * transforms are not covered by MotionConfig; those components check
 * `useHydratedReducedMotion()` themselves.
 */
export function MotionPreferences({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}

/**
 * framer-motion's `useReducedMotion()`, but `false` until the component has
 * hydrated. The static export is rendered without the visitor's setting, so the
 * first client render must match it; switching to the reduced version after
 * mount avoids a hydration mismatch (and server styles left in place).
 */
export function useHydratedReducedMotion(): boolean {
  const prefersReducedMotion = useReducedMotion()
  const [hydrated, setHydrated] = useState(false)
  useEffect(() => {
    setHydrated(true)
  }, [])
  return hydrated && prefersReducedMotion === true
}
