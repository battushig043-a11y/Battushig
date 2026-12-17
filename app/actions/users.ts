'use server'

import { revalidatePath } from 'next/cache'
import { desc, eq } from 'drizzle-orm'
import { db } from '@/lib/db'
import { user } from '@/lib/db/schema'
import { ADMIN_EMAIL } from '@/lib/auth'
import { requireAdmin } from '@/lib/session'

export async function listUsers() {
  await requireAdmin()
  return db
    .select({ id: user.id, name: user.name, email: user.email, role: user.role, createdAt: user.createdAt })
    .from(user)
    .orderBy(desc(user.createdAt))
}

export async function toggleUserRole(id: string) {
  const admin = await requireAdmin()
  if (id === admin.id) return
  const [target] = await db.select({ email: user.email, role: user.role }).from(user).where(eq(user.id, id))
  if (!target || target.email.toLowerCase() === ADMIN_EMAIL) return
  const role = target.role === 'admin' ? 'user' : 'admin'
  await db.update(user).set({ role, updatedAt: new Date() }).where(eq(user.id, id))
  revalidatePath('/dashboard/users')
}
