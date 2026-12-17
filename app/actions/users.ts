'use server'

import { revalidatePath } from 'next/cache'
import { and, desc, eq } from 'drizzle-orm'
import { db } from '@/lib/db'
import { businessMembers, user } from '@/lib/db/schema'
import { ADMIN_EMAIL } from '@/lib/auth'
import { requireAdmin } from '@/lib/session'

export async function listUsers() {
  const admin = await requireAdmin()
  if (!admin.businessId) return []
  return db
    .select({ id: user.id, name: user.name, email: user.email, role: user.role, createdAt: user.createdAt })
    .from(user)
    .innerJoin(businessMembers, and(eq(businessMembers.userId, user.id), eq(businessMembers.businessId, admin.businessId)))
    .orderBy(desc(user.createdAt))
}

export async function toggleUserRole(id: string) {
  const admin = await requireAdmin()
  if (id === admin.id) return
  if (!admin.businessId) return
  const [target] = await db
    .select({ email: user.email, role: user.role })
    .from(user)
    .innerJoin(businessMembers, and(eq(businessMembers.userId, user.id), eq(businessMembers.businessId, admin.businessId)))
    .where(eq(user.id, id))
    .limit(1)
  if (!target || target.email.toLowerCase() === ADMIN_EMAIL) return
  const role = target.role === 'admin' ? 'user' : 'admin'
  await db.update(user).set({ role, updatedAt: new Date() }).where(eq(user.id, id))
  await db.update(businessMembers).set({ role }).where(and(eq(businessMembers.userId, id), eq(businessMembers.businessId, admin.businessId)))
  revalidatePath('/dashboard/users')
}
