import { useEffect, useState } from 'react'
import { calendar } from '../data/events'

export function useEventCalendar() {
  const [now, setNow] = useState(Date.now)
  const upcoming = calendar.filter(event => event.endsAt > now)
  const past = calendar.filter(event => event.endsAt <= now).reverse()

  useEffect(() => {
    const nextEnd = calendar.reduce((soonest, event) =>
      event.endsAt > now ? Math.min(soonest, event.endsAt) : soonest, Infinity)
    if (!Number.isFinite(nextEnd)) return

    function refresh() {
      setNow(Date.now())
    }

    // Browser timeouts are limited to a signed 32-bit delay.
    const timer = window.setTimeout(refresh, Math.min(Math.max(0, nextEnd - Date.now()), 2_147_483_647))
    window.addEventListener('focus', refresh)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('focus', refresh)
    }
  }, [now])

  return { upcoming, past }
}
