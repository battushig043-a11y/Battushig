'use server'

import { revalidatePath } from 'next/cache'
import { and, desc, eq, isNull, sql } from 'drizzle-orm'
import { z } from 'zod'
import { db } from '@/lib/db'
import { attendance, employees } from '@/lib/db/schema'
import { requireAdmin, requireUser, type AppUser } from '@/lib/session'

async function findLinkedEmployee(current: AppUser) {
  if (!current.businessId) return null
  const [row] = await db
    .select({ id: employees.id, fullName: employees.fullName, position: employees.position })
    .from(employees)
    .where(and(eq(employees.businessId, current.businessId), sql`lower(${employees.email}) = lower(${current.email})`))
    .limit(1)
  return row ?? null
}

export async function getMyAttendance() {
  const current = await requireUser()
  const employee = await findLinkedEmployee(current)
  if (!employee) return null
  const recent = await db
    .select({ id: attendance.id, clockIn: attendance.clockIn, clockOut: attendance.clockOut })
    .from(attendance)
    .where(eq(attendance.employeeId, employee.id))
    .orderBy(desc(attendance.clockIn))
    .limit(5)
  const openShift = recent.find((r) => r.clockOut === null) ?? null
  return { employee, openShift, recent }
}

const coordsSchema = z.object({
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
  accuracy: z.number().min(0).max(100_000),
})

export type ClockResult = { ok: boolean; message: string }

export async function clockIn(input: unknown): Promise<ClockResult> {
  const current = await requireUser()
  const coords = coordsSchema.safeParse(input)
  if (!coords.success) return { ok: false, message: 'Байршил тодорхойлогдсонгүй.' }
  const employee = await findLinkedEmployee(current)
  if (!employee) return { ok: false, message: 'Ажилтны бүртгэл олдсонгүй.' }
  const { lat, lng, accuracy } = coords.data
  await db
    .insert(attendance)
    .values({ employeeId: employee.id, userId: current.id, inLat: lat, inLng: lng, inAccuracy: accuracy })
    .onConflictDoNothing()
  revalidatePath('/dashboard', 'layout')
  return { ok: true, message: 'Ирсэн цаг бүртгэгдлээ.' }
}

export async function clockOut(input: unknown): Promise<ClockResult> {
  const current = await requireUser()
  const coords = coordsSchema.safeParse(input)
  if (!coords.success) return { ok: false, message: 'Байршил тодорхойлогдсонгүй.' }
  const employee = await findLinkedEmployee(current)
  if (!employee) return { ok: false, message: 'Ажилтны бүртгэл олдсонгүй.' }
  const { lat, lng, accuracy } = coords.data
  await db
    .update(attendance)
    .set({ clockOut: new Date(), outLat: lat, outLng: lng, outAccuracy: accuracy })
    .where(and(eq(attendance.employeeId, employee.id), isNull(attendance.clockOut)))
  revalidatePath('/dashboard', 'layout')
  return { ok: true, message: 'Гарсан цаг бүртгэгдлээ.' }
}

export async function listAttendance() {
  const admin = await requireAdmin()
  if (!admin.businessId) return []
  return db
    .select({
      id: attendance.id,
      fullName: employees.fullName,
      department: employees.department,
      clockIn: attendance.clockIn,
      clockOut: attendance.clockOut,
      inLat: attendance.inLat,
      inLng: attendance.inLng,
      inAccuracy: attendance.inAccuracy,
      outLat: attendance.outLat,
      outLng: attendance.outLng,
      outAccuracy: attendance.outAccuracy,
    })
    .from(attendance)
    .innerJoin(employees, and(eq(attendance.employeeId, employees.id), eq(employees.businessId, admin.businessId)))
    .orderBy(desc(attendance.clockIn))
    .limit(100)
}
