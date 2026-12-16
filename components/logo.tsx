import Link from 'next/link'
import { Users } from 'lucide-react'

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
        <Users className="size-5" aria-hidden="true" />
      </span>
      <span className="font-display text-lg font-semibold tracking-tight">Ажилтан</span>
    </Link>
  )
}
