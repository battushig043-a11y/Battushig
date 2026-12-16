import { listEmployees } from '@/app/actions/employees'
import { requireUser } from '@/lib/session'
import { StatsCards } from '@/components/dashboard/stats-cards'
import { EmployeeForm } from '@/components/dashboard/employee-form'
import { EmployeeTable } from '@/components/dashboard/employee-table'

export default async function DashboardPage() {
  const [current, employees] = await Promise.all([requireUser(), listEmployees()])
  const isAdmin = current.role === 'admin'

  return (
    <>
      <header className="flex flex-col gap-2">
        <h1 className="font-display text-3xl font-semibold tracking-tight">Ажилчид</h1>
        <p className="leading-relaxed text-muted-foreground">
          {isAdmin ? 'Ажилчдыг бүртгэх, төлөв өөрчлөх, устгах боломжтой.' : 'Байгууллагын ажилчдын жагсаалт.'}
        </p>
      </header>
      <StatsCards employees={employees} />
      {isAdmin && <EmployeeForm />}
      <EmployeeTable employees={employees} isAdmin={isAdmin} />
    </>
  )
}
