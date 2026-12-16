import type { Employee } from '@/lib/db/schema'

type Row = Omit<Employee, 'salary'> & { salary: number | null }

export function StatsCards({ employees }: { employees: Row[] }) {
  const active = employees.filter((e) => e.status === 'active').length
  const departments = new Set(employees.map((e) => e.department)).size
  const stats = [
    { label: 'Нийт ажилтан', value: employees.length },
    { label: 'Идэвхтэй', value: active },
    { label: 'Чөлөөтэй', value: employees.length - active },
    { label: 'Хэлтэс', value: departments },
  ]

  return (
    <section aria-label="Тойм" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col gap-1 rounded-2xl border bg-card p-5">
          <span className="text-sm text-muted-foreground">{stat.label}</span>
          <span className="font-display text-3xl font-semibold">{stat.value}</span>
        </div>
      ))}
    </section>
  )
}
