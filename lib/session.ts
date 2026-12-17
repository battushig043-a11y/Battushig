import 'server-only'
import { headers } from 'next/headers'
import { eq } from 'drizzle-orm'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { businessMembers, user } from '@/lib/db/schema'

export type AppUser = { id: string; name: string; email: string; role: 'admin' | 'user'; businessId: number | null }

export async function getCurrentUser(): Promise<AppUser | null> {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) return null
  const [row] = await db
    .select({ id: user.id, name: user.name, email: user.email, role: user.role })
    .from(user)
    .where(eq(user.id, session.user.id))
  if (!row) return null
  const [membership] = await db
    .select({ businessId: businessMembers.businessId, role: businessMembers.role })
    .from(businessMembers)
    .where(eq(businessMembers.userId, row.id))
    .limit(1)
  return {
    ...row,
    role: membership?.role === 'admin' || row.role === 'admin' ? 'admin' : 'user',
    businessId: membership?.businessId ?? null,
  }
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
