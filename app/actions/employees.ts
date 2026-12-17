'use server'

import { revalidatePath } from 'next/cache'
import { and, desc, eq } from 'drizzle-orm'
import { z } from 'zod'
import { db } from '@/lib/db'
import { employees } from '@/lib/db/schema'
import { requireAdmin, requireUser } from '@/lib/session'
import { DEPARTMENTS } from '@/lib/constants'

const employeeSchema = z.object({
  fullName: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  phone: z.string().trim().max(20).optional().default(''),
  position: z.string().trim().min(2).max(60),
  department: z.enum(DEPARTMENTS),
  salary: z.coerce.number().int().min(0).max(1_000_000_000),
})

export type FormState = { ok: boolean; message: string } | null

export async function listEmployees() {
  const current = await requireUser()
  if (!current.businessId) return []
  const rows = await db.select().from(employees).where(eq(employees.businessId, current.businessId)).orderBy(desc(employees.createdAt))
  if (current.role === 'admin') return rows
  return rows.map((row) => ({ ...row, salary: null as number | null }))
}

export async function createEmployee(_prev: FormState, formData: FormData): Promise<FormState> {
  const admin = await requireAdmin()
  const parsed = employeeSchema.safeParse({
    fullName: formData.get('fullName'),
    email: formData.get('email'),
    phone: formData.get('phone') ?? '',
    position: formData.get('position'),
    department: formData.get('department'),
    salary: formData.get('salary'),
  })
  if (!parsed.success) return { ok: false, message: 'Мэдээллээ зөв бөглөнө үү.' }
  if (!admin.businessId) return { ok: false, message: 'Бизнес сонгогдоогүй байна.' }
  await db.insert(employees).values({ ...parsed.data, businessId: admin.businessId, createdBy: admin.id })
  revalidatePath('/dashboard')
  return { ok: true, message: 'Ажилтан амжилттай бүртгэгдлээ.' }
}

export async function toggleEmployeeStatus(id: number) {
  const admin = await requireAdmin()
  if (!admin.businessId) return
  const [row] = await db.select({ status: employees.status }).from(employees).where(and(eq(employees.id, id), eq(employees.businessId, admin.businessId)))
  if (!row) return
  const status = row.status === 'active' ? 'leave' : 'active'
  await db.update(employees).set({ status }).where(and(eq(employees.id, id), eq(employees.businessId, admin.businessId)))
  revalidatePath('/dashboard')
}

export async function deleteEmployee(id: number) {
  const admin = await requireAdmin()
  if (!admin.businessId) return
  await db.delete(employees).where(and(eq(employees.id, id), eq(employees.businessId, admin.businessId)))
  revalidatePath('/dashboard')
}
