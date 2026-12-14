'use client'

import { useEffect } from 'react'

/**
 * GitHub Pages serves each exported page as `<route>.html`, so `/flyers` works
 * but `/flyers/` falls through to the 404 page. When the 404 page loads for a
 * path that ends in a slash, send the visitor to the same path without it.
 * A path that is still missing after that shows the normal 404 page, so this
 * cannot loop.
 */
export function trailingSlashTarget(pathname: string, search = '', hash = ''): string | null {
  if (pathname.length <= 1 || !pathname.endsWith('/')) return null
  const trimmed = pathname.replace(/\/+$/, '')
  if (!trimmed) return null
  return `${trimmed}${search}${hash}`
}

export default function TrailingSlashRedirect() {
  useEffect(() => {
    const { pathname, search, hash } = window.location
    const target = trailingSlashTarget(pathname, search, hash)
    if (target) window.location.replace(target)
  }, [])
  return null
}
