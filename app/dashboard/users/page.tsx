import { redirect } from 'next/navigation'
import { listUsers, toggleUserRole } from '@/app/actions/users'
import { ADMIN_EMAIL } from '@/lib/auth'
import { getCurrentUser } from '@/lib/session'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export default async function UsersPage() {
  const current = await getCurrentUser()
  if (current?.role !== 'admin') redirect('/dashboard')
  const users = await listUsers()

  return (
    <>
      <header className="flex flex-col gap-2">
        <h1 className="font-display text-3xl font-semibold tracking-tight">Хэрэглэгчид</h1>
        <p className="leading-relaxed text-muted-foreground">Системийн хэрэглэгчдийн эрхийг удирдана.</p>
      </header>
      <ul className="flex flex-col gap-3">
        {users.map((u) => {
          const locked = u.id === current.id || u.email.toLowerCase() === ADMIN_EMAIL
          const isAdmin = u.role === 'admin'
          return (
            <li key={u.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-card px-5 py-4">
              <div className="flex flex-col">
                <span className="font-medium">{u.name}</span>
                <span className="text-sm text-muted-foreground">{u.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant={isAdmin ? 'default' : 'secondary'}>{isAdmin ? 'Админ' : 'Хэрэглэгч'}</Badge>
                {!locked && (
                  <form action={toggleUserRole.bind(null, u.id)}>
                    <Button type="submit" variant="outline" size="sm">
                      {isAdmin ? 'Хэрэглэгч болгох' : 'Админ болгох'}
                    </Button>
                  </form>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </>
  )
}
