import { Trash2, RefreshCw } from 'lucide-react'
import { deleteEmployee, toggleEmployeeStatus } from '@/app/actions/employees'
import type { Employee } from '@/lib/db/schema'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

type Row = Omit<Employee, 'salary'> & { salary: number | null }

const money = new Intl.NumberFormat('mn-MN')

export function EmployeeTable({ employees, isAdmin }: { employees: Row[]; isAdmin: boolean }) {
  if (employees.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed bg-card p-10 text-center text-muted-foreground">
        Одоогоор бүртгэлтэй ажилтан алга.
      </div>
    )
  }

  return (
    <section aria-label="Ажилчдын жагсаалт" className="overflow-x-auto rounded-2xl border bg-card">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead className="border-b text-xs uppercase tracking-wide text-muted-foreground">
          <tr>
            <th scope="col" className="px-5 py-3 font-medium">Ажилтан</th>
            <th scope="col" className="px-5 py-3 font-medium">Албан тушаал</th>
            <th scope="col" className="px-5 py-3 font-medium">Хэлтэс</th>
            {isAdmin && <th scope="col" className="px-5 py-3 font-medium">Цалин</th>}
            <th scope="col" className="px-5 py-3 font-medium">Төлөв</th>
            {isAdmin && <th scope="col" className="px-5 py-3 text-right font-medium">Үйлдэл</th>}
          </tr>
        </thead>
        <tbody>
          {employees.map((e) => (
            <tr key={e.id} className="border-b last:border-0 transition-colors hover:bg-secondary/40">
              <td className="px-5 py-4">
                <div className="flex flex-col">
                  <span className="font-medium">{e.fullName}</span>
                  <span className="text-xs text-muted-foreground">
                    {e.email}
                    {e.phone ? ` · ${e.phone}` : ''}
                  </span>
                </div>
              </td>
              <td className="px-5 py-4">{e.position}</td>
              <td className="px-5 py-4 text-muted-foreground">{e.department}</td>
              {isAdmin && <td className="px-5 py-4 tabular-nums">{money.format(e.salary ?? 0)}₮</td>}
              <td className="px-5 py-4">
                <Badge variant={e.status === 'active' ? 'default' : 'secondary'}>
                  {e.status === 'active' ? 'Идэвхтэй' : 'Чөлөөтэй'}
                </Badge>
              </td>
              {isAdmin && (
                <td className="px-5 py-4">
                  <div className="flex justify-end gap-1">
                    <form action={toggleEmployeeStatus.bind(null, e.id)}>
                      <Button type="submit" variant="ghost" size="icon-sm" aria-label={`${e.fullName}-ийн төлөв солих`}>
                        <RefreshCw aria-hidden="true" />
                      </Button>
                    </form>
                    <form action={deleteEmployee.bind(null, e.id)}>
                      <Button type="submit" variant="destructive" size="icon-sm" aria-label={`${e.fullName}-г устгах`}>
                        <Trash2 aria-hidden="true" />
                      </Button>
                    </form>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
