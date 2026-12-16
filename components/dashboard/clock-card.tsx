import { Clock } from 'lucide-react'
import { getMyAttendance } from '@/app/actions/attendance'
import { formatDate, formatDuration, formatTime } from '@/lib/time'
import { ClockButton } from '@/components/dashboard/clock-button'

export async function ClockCard({ isAdmin }: { isAdmin: boolean }) {
  const data = await getMyAttendance()

  if (!data) {
    if (isAdmin) return null
    return (
      <section className="flex items-center gap-3 rounded-2xl border border-dashed bg-card p-5 text-sm text-muted-foreground">
        <Clock className="size-5 shrink-0" aria-hidden="true" />
        Таны имэйл ажилтны бүртгэлтэй холбогдоогүй тул ирц бүртгэх боломжгүй. Админд хандана уу.
      </section>
    )
  }

  const { employee, openShift, recent } = data

  return (
    <section aria-labelledby="clock-title" className="flex flex-col gap-5 rounded-2xl border bg-card p-6 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-col gap-1">
        <h2 id="clock-title" className="flex items-center gap-2 font-display text-lg font-semibold">
          <Clock className="size-5 text-accent" aria-hidden="true" />
          Ирц бүртгэл
        </h2>
        <p className="text-sm text-muted-foreground">
          {employee.fullName} · {employee.position}
        </p>
        <p className="text-sm" role="status">
          {openShift ? (
            <>
              <span className="text-accent">Ажил дээр</span> — {formatTime(openShift.clockIn)}-с хойш
            </>
          ) : (
            <span className="text-muted-foreground">Одоогоор ирц бүртгээгүй байна</span>
          )}
        </p>
      </div>
      <div className="flex flex-col gap-3 lg:items-end">
        <ClockButton onShift={Boolean(openShift)} />
        {recent.some((r) => r.clockOut) && (
          <ul className="flex flex-col gap-1 text-xs text-muted-foreground lg:items-end" aria-label="Сүүлийн ирц">
            {recent
              .filter((r) => r.clockOut)
              .slice(0, 3)
              .map((r) => (
                <li key={r.id} className="tabular-nums">
                  {formatDate(r.clockIn)} · {formatTime(r.clockIn)}–{formatTime(r.clockOut!)} ({formatDuration(r.clockIn, r.clockOut!)})
                </li>
              ))}
          </ul>
        )}
      </div>
    </section>
  )
}
