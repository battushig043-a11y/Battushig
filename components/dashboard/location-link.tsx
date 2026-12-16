import { MapPin } from 'lucide-react'

export function LocationLink({ label, lat, lng, accuracy }: { label: string; lat: number | null; lng: number | null; accuracy: number | null }) {
  if (lat === null || lng === null) return <span className="text-xs text-muted-foreground">{label}: —</span>
  return (
    <a
      href={`https://www.google.com/maps?q=${lat},${lng}`}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-1 text-xs text-primary hover:underline"
    >
      <MapPin className="size-3" aria-hidden="true" />
      {label}
      {accuracy !== null && <span className="text-muted-foreground">{` (±${Math.round(accuracy)}м)`}</span>}
    </a>
  )
}
