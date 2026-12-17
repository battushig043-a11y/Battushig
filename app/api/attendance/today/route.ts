import { NextResponse } from 'next/server'
import { listAttendance } from '@/app/actions/attendance'

function escapeCsv(value: string | number | null) {
  const text = value === null ? '' : String(value)
  return '"' + text.replace(/^[=+@-]/, "'$&").replace(/"/g, '""') + '"'
}

export async function GET() {
  if (process.env.GITHUB_PAGES === 'true') {
    return new NextResponse(null, { status: 404 })
  }

  const records = await listAttendance()
  const today = new Date()
  const rows = records.filter((record) => {
    const date = new Date(record.clockIn)
    return date.getFullYear() === today.getFullYear()
      && date.getMonth() === today.getMonth()
      && date.getDate() === today.getDate()
  })

  const csvRows = rows.map((record) => [
    record.fullName,
    record.department,
    record.clockIn.toISOString(),
    record.clockOut?.toISOString() ?? '',
    record.inLat,
    record.inLng,
    record.inAccuracy,
    record.outLat,
    record.outLng,
    record.outAccuracy,
  ])

  const csv = '\uFEFF' + [
    ['Нэр', 'Хэлтэс', 'Ирсэн', 'Явсан', 'Ирсэн өргөрөг', 'Ирсэн уртраг', 'Ирсэн нарийвчлал', 'Явсан өргөрөг', 'Явсан уртраг', 'Явсан нарийвчлал'],
    ...csvRows,
  ].map((row) => row.map(escapeCsv).join(',')).join('\r\n')

  const date = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
  return new NextResponse(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="attendance-${date}.csv"`,
    },
  })
}
