import { listEmployees } from '@/app/actions/employees'
import { ClockCard } from '@/components/dashboard/clock-card'
import { EmployeeForm } from '@/components/dashboard/employee-form'
import { EmployeeTable } from '@/components/dashboard/employee-table'
import { StatsCards } from '@/components/dashboard/stats-cards'
import { getCurrentUser } from '@/lib/session'

export default async function DashboardPage() {
  if (process.env.GITHUB_PAGES === 'true') {
    return <div className="mx-auto max-w-7xl"><a href="/demo" className="text-primary underline">Бизнесийн демо самбарт очих</a></div>
  }

  const user = await getCurrentUser()
  if (!user) return null
  const employees = await listEmployees()
  const isAdmin = user.role === 'admin'

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
      <ClockCard isAdmin={isAdmin} />
      <StatsCards employees={employees} />
      {isAdmin && <EmployeeForm />}
      <EmployeeTable employees={employees} isAdmin={isAdmin} />
    </div>
  )
}
