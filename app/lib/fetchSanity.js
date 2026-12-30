const PROJECT_ID = '4tlm8bbe'
const DATASET = 'production'
const API_VERSION = '2026-05-20'
const TIMEOUT_MS = 8000
const MAX_ATTEMPTS = 2

export async function fetchSanity(query, params = {}) {
  const encodedQuery = encodeURIComponent(query)
  const paramsParts = Object.entries(params).map(
    ([k, v]) => `$${k}=${encodeURIComponent(JSON.stringify(v))}`
  )
  const qs = [encodedQuery ? `query=${encodedQuery}` : '', ...paramsParts]
    .filter(Boolean)
    .join('&')

  const url = `https://${PROJECT_ID}.api.sanity.io/v${API_VERSION}/data/query/${DATASET}?${qs}`

  let lastError
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const res = await fetch(url, {
        next: { revalidate: 60 },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      })
      if (res.ok) {
        const json = await res.json()
        return json.result
      }
      lastError = new Error(`Sanity fetch failed: ${res.status}`)
      // Client errors (bad query, auth) will not succeed on retry.
      if (res.status < 500 && res.status !== 429) break
    } catch (error) {
      lastError = error
    }
  }
  throw lastError
}
