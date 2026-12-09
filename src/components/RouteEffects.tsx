import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

const titles: Record<string, string> = {
  '/': "English Lounge | Dalian's Cross-Cultural Community",
  '/events': 'Events | English Lounge Dalian',
  '/highlights': 'Highlights | English Lounge Dalian',
  '/community': 'Community | English Lounge Dalian',
  '/about': 'About | English Lounge Dalian',
  '/collaborate': 'Collaborate | English Lounge Dalian',
  '/join': 'Join EL | English Lounge Dalian',
}

export function RouteEffects() {
  const { pathname, hash, key } = useLocation()
  const previousKey = useRef(key)
  useEffect(() => {
    document.title = titles[pathname.replace(/\/$/, '') || '/'] ?? 'English Lounge / 易言'
    const frame = requestAnimationFrame(() => {
      const navigated = previousKey.current !== key
      previousKey.current = key
      const target = hash ? document.getElementById(hash.slice(1)) : null
      if (target) {
        target.focus({ preventScroll: true })
        target.scrollIntoView()
      } else {
        if (navigated) document.getElementById('main-content')?.focus({ preventScroll: true })
        window.scrollTo({ top: 0 })
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash, key])
  return null
}
