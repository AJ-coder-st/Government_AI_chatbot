"use client"
import { useEffect } from 'react'

// Lightweight wrapper to use Anime.js without breaking SSR
// Usage:
// useAnimeEffect(async (anime) => anime.default({ targets: '.selector', opacity: [0,1] }))
// Optionally return a cleanup that calls anime.remove(targets)
export function useAnimeEffect(
  setup: (anime: any) => void | (() => void),
  deps: React.DependencyList = []
) {
  useEffect(() => {
    let cleanup: void | (() => void)
    let mounted = true
    import('animejs')
      .then((mod) => {
        if (!mounted) return
        const anime = (mod as any).default ?? mod
        const maybeCleanup = setup(anime)
        cleanup = maybeCleanup || cleanup
      })
      .catch(() => {})
    return () => {
      mounted = false
      if (typeof cleanup === 'function') cleanup()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
