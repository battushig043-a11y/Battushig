'use server'

import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { db } from '@/lib/db'
import { businesses, businessMembers, user } from '@/lib/db/schema'
import { requireUser } from '@/lib/session'
import { eq } from 'drizzle-orm'

export async function createBusiness(name: string) {
  const current = await requireUser()
  const parsed = z.string().trim().min(2).max(100).safeParse(name)
  if (!parsed.success) return { ok: false, message: 'Байгууллагын нэрийг оруулна уу.' }

  const [existing] = await db
    .select({ businessId: businessMembers.businessId })
    .from(businessMembers)
    .where(eq(businessMembers.userId, current.id))
    .limit(1)
  if (existing) return { ok: true, message: 'Байгууллага аль хэдийн үүссэн байна.' }

  const [business] = await db
    .insert(businesses)
    .values({ name: parsed.data, ownerId: current.id })
    .returning({ id: businesses.id })

  await db.insert(businessMembers).values({
    businessId: business.id,
    userId: current.id,
    role: 'admin',
  })
  await db.update(user).set({ role: 'admin', updatedAt: new Date() }).where(eq(user.id, current.id))

  revalidatePath('/dashboard')
  return { ok: true, message: 'Байгууллага амжилттай үүслээ.' }
}
