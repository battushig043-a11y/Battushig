import { redirect } from 'next/navigation'
import { getCurrentUser } from '@/lib/session'
import { Sidebar } from '@/components/dashboard/sidebar'

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const current = await getCurrentUser()
  if (!current) redirect('/sign-in')

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar user={current} />
      <main className="flex flex-1 flex-col gap-8 px-6 py-8 md:px-10">{children}</main>
    </div>
  )
}
