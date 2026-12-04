'use client'

import { useEffect } from 'react'

// The browser jumps to #experience before the web fonts load, then the page reflows and the jump lands off target
export function HashScroll() {
  useEffect(() => {
    const id = location.hash.slice(1)
    if (!id) return
    document.fonts.ready.then(() => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' }))
  }, [])

  return null
}
