'use client'

import { useEffect } from 'react'

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main className="article-page">
      <h1>Something went wrong</h1>
      <p>This page could not be loaded right now. Please try again in a moment.</p>
      <button type="button" className="article-back-link" onClick={() => reset()}>
        Try again
      </button>
    </main>
  )
}
