import { createClient, type SanityClient } from "@sanity/client"

// Browser bundle: only public, read-only settings are exposed (VITE_ prefix).
// The private SANITY_API_READ_TOKEN is intentionally never read here so it
// cannot leak into client JavaScript; the dataset must allow public reads.
export function getSanityConfig() {
  const projectId = import.meta.env.VITE_SANITY_PROJECT_ID as string | undefined
  const dataset = (import.meta.env.VITE_SANITY_DATASET as string | undefined) ?? "production"
  const apiVersion = (import.meta.env.VITE_SANITY_API_VERSION as string | undefined) ?? "2024-10-01"

  if (!projectId) {
    return null
  }

  return { projectId, dataset, apiVersion }
}

export function createSanityClient(): SanityClient | null {
  const config = getSanityConfig()
  if (!config) return null

  return createClient({
    projectId: config.projectId,
    dataset: config.dataset,
    apiVersion: config.apiVersion,
    useCdn: true,
  })
}

export function isSanityConfigured(): boolean {
  return Boolean(import.meta.env.VITE_SANITY_PROJECT_ID)
}
