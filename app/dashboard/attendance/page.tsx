import { listAttendance } from '@/app/actions/attendance'
import { formatDate, formatTime } from '@/lib/time'

export default async function AttendancePage() {
  if (process.env.GITHUB_PAGES === 'true') {
    return <div className="mx-auto max-w-7xl"><a href="/demo" className="text-primary underline">Демо ирцийн самбарт очих</a></div>
  }

  const rows = await listAttendance()

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-accent">ИРЦ</p>
          <h1 className="mt-1 font-display text-2xl font-semibold">Ирцийн бүртгэл</h1>
        </div>
        <a
          href="/api/attendance/today"
          download
          className="inline-flex h-10 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground"
        >
          Өнөөдрийн Excel
        </a>
      </div>

      <div className="overflow-x-auto rounded-2xl border bg-card">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="border-b text-xs text-muted-foreground">
            <tr>
              <th className="px-5 py-3 font-medium">Ажилтан</th>
              <th className="px-5 py-3 font-medium">Хэлтэс</th>
              <th className="px-5 py-3 font-medium">Ирсэн</th>
              <th className="px-5 py-3 font-medium">Явсан</th>
              <th className="px-5 py-3 font-medium">Ирцийн байршил</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-b last:border-0">
                <td className="px-5 py-4 font-medium">{row.fullName}</td>
                <td className="px-5 py-4 text-muted-foreground">{row.department}</td>
                <td className="px-5 py-4 tabular-nums">{formatDate(row.clockIn)} · {formatTime(row.clockIn)}</td>
                <td className="px-5 py-4 tabular-nums">{row.clockOut ? `${formatDate(row.clockOut)} · ${formatTime(row.clockOut)}` : 'Ажил дээр'}</td>
                <td className="px-5 py-4">
                  <a
                    className="text-primary hover:underline"
                    href={`https://www.google.com/maps?q=${row.inLat},${row.inLng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    ±{Math.round(row.inAccuracy)} м
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
