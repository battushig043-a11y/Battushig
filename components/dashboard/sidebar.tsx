import Link from 'next/link'
import { CalendarCheck, LayoutGrid, ShieldCheck } from 'lucide-react'
import { Logo } from '@/components/logo'
import { Badge } from '@/components/ui/badge'
import { SignOutButton } from '@/components/dashboard/sign-out-button'
import type { AppUser } from '@/lib/session'

export function Sidebar({ user }: { user: AppUser }) {
  const isAdmin = user.role === 'admin'
  const links = [
    { href: '/dashboard', label: 'Ажилчид', icon: LayoutGrid },
    ...(isAdmin ? [{ href: '/dashboard/attendance', label: 'Ирцийн бүртгэл', icon: CalendarCheck }] : []),
    ...(isAdmin ? [{ href: '/dashboard/users', label: 'Хэрэглэгчид', icon: ShieldCheck }] : []),
  ]

  return (
    <aside className="flex flex-col gap-6 border-b bg-card px-5 py-5 md:sticky md:top-0 md:h-screen md:w-64 md:border-b-0 md:border-r">
      <Logo />
      <nav aria-label="Самбарын цэс" className="flex gap-1 md:flex-col">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <Icon className="size-4" aria-hidden="true" />
            {label}
          </Link>
        ))}
      </nav>
      <div className="flex flex-col gap-3 rounded-xl border bg-background p-4 md:mt-auto">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-sm font-medium">{user.name}</span>
          <Badge variant={isAdmin ? 'default' : 'secondary'}>{isAdmin ? 'Админ' : 'Хэрэглэгч'}</Badge>
        </div>
        <span className="truncate text-xs text-muted-foreground">{user.email}</span>
        <SignOutButton />
      </div>
    </aside>
  )
}
