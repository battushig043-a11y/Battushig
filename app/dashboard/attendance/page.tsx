import { redirect } from 'next/navigation'
import { listAttendance } from '@/app/actions/attendance'
import { getCurrentUser } from '@/lib/session'
import { formatDate, formatDuration, formatTime } from '@/lib/time'
import { Badge } from '@/components/ui/badge'
import { LocationLink } from '@/components/dashboard/location-link'

export default async function AttendancePage() {
  const current = await getCurrentUser()
  if (current?.role !== 'admin') redirect('/dashboard')
  const rows = await listAttendance()

  return (
    <>
      <header className="flex flex-col gap-2">
        <h1 className="font-display text-3xl font-semibold tracking-tight">Ирц</h1>
        <p className="leading-relaxed text-muted-foreground">Ажилчдын ирсэн, гарсан цаг (Улаанбаатарын цагаар) болон бүртгэсэн байршил.</p>
      </header>
      {rows.length === 0 ? (
        <div className="rounded-2xl border border-dashed bg-card p-10 text-center text-muted-foreground">
          Одоогоор ирцийн бүртгэл алга.
        </div>
      ) : (
        <section aria-label="Ирцийн жагсаалт" className="overflow-x-auto rounded-2xl border bg-card">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead className="border-b text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th scope="col" className="px-5 py-3 font-medium">Ажилтан</th>
                <th scope="col" className="px-5 py-3 font-medium">Огноо</th>
                <th scope="col" className="px-5 py-3 font-medium">Ирсэн</th>
                <th scope="col" className="px-5 py-3 font-medium">Гарсан</th>
                <th scope="col" className="px-5 py-3 font-medium">Нийт</th>
                <th scope="col" className="px-5 py-3 font-medium">Байршил</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-b last:border-0">
                  <td className="px-5 py-4">
                    <div className="flex flex-col">
                      <span className="font-medium">{r.fullName}</span>
                      <span className="text-xs text-muted-foreground">{r.department}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 tabular-nums text-muted-foreground">{formatDate(r.clockIn)}</td>
                  <td className="px-5 py-4 tabular-nums">{formatTime(r.clockIn)}</td>
                  <td className="px-5 py-4 tabular-nums">
                    {r.clockOut ? formatTime(r.clockOut) : <Badge>Ажил дээр</Badge>}
                  </td>
                  <td className="px-5 py-4 tabular-nums text-muted-foreground">
                    {r.clockOut ? formatDuration(r.clockIn, r.clockOut) : '—'}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-col gap-1">
                      <LocationLink label="Ирсэн" lat={r.inLat} lng={r.inLng} accuracy={r.inAccuracy} />
                      {r.clockOut && <LocationLink label="Гарсан" lat={r.outLat} lng={r.outLng} accuracy={r.outAccuracy} />}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </>
  )
}
