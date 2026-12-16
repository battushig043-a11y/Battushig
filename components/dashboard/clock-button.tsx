'use client'

import { useState, useTransition } from 'react'
import { LogIn, LogOut, MapPin } from 'lucide-react'
import { clockIn, clockOut } from '@/app/actions/attendance'
import { Button } from '@/components/ui/button'

function getPosition() {
  return new Promise<GeolocationPosition>((resolve, reject) => {
    if (!navigator.geolocation) return reject(new Error('unsupported'))
    navigator.geolocation.getCurrentPosition(resolve, reject, { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 })
  })
}

export function ClockButton({ onShift }: { onShift: boolean }) {
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null)
  const [locating, setLocating] = useState(false)
  const [pending, startTransition] = useTransition()
  const busy = locating || pending

  async function handleClick() {
    setMessage(null)
    setLocating(true)
    let position: GeolocationPosition
    try {
      position = await getPosition()
    } catch {
      setLocating(false)
      setMessage({ ok: false, text: 'Байршлын зөвшөөрөл шаардлагатай. Хөтчийн тохиргооноос байршлыг зөвшөөрнө үү.' })
      return
    }
    setLocating(false)
    const coords = { lat: position.coords.latitude, lng: position.coords.longitude, accuracy: position.coords.accuracy }
    startTransition(async () => {
      const result = onShift ? await clockOut(coords) : await clockIn(coords)
      setMessage({ ok: result.ok, text: result.message })
    })
  }

  return (
    <div className="flex flex-col gap-2 lg:items-end">
      <Button onClick={handleClick} disabled={busy} variant={onShift ? 'outline' : 'default'} className="h-11 px-6">
        {onShift ? <LogOut aria-hidden="true" /> : <LogIn aria-hidden="true" />}
        {locating ? 'Байршил тогтоож байна...' : pending ? 'Хадгалж байна...' : onShift ? 'Гарах цаг бүртгэх' : 'Ирсэн цаг бүртгэх'}
      </Button>
      <p className="flex items-center gap-1 text-xs text-muted-foreground">
        <MapPin className="size-3" aria-hidden="true" />
        Бүртгэх үед таны байршил хадгалагдана
      </p>
      {message && (
        <p role="status" className={message.ok ? 'text-sm text-accent' : 'text-sm text-destructive'}>
          {message.text}
        </p>
      )}
    </div>
  )
}
