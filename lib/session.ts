import 'server-only'
import { headers } from 'next/headers'
import { eq } from 'drizzle-orm'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { user } from '@/lib/db/schema'

export type AppUser = { id: string; name: string; email: string; role: 'admin' | 'user' }

export async function getCurrentUser(): Promise<AppUser | null> {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) return null
  const [row] = await db
    .select({ id: user.id, name: user.name, email: user.email, role: user.role })
    .from(user)
    .where(eq(user.id, session.user.id))
  if (!row) return null
  return { ...row, role: row.role === 'admin' ? 'admin' : 'user' }
}

export async function requireUser() {
  const current = await getCurrentUser()
  if (!current) throw new Error('Unauthorized')
  return current
}

export async function requireAdmin() {
  const current = await requireUser()
  if (current.role !== 'admin') throw new Error('Forbidden')
  return current
}
