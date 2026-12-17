import { redirect } from 'next/navigation'
import { Sidebar } from '@/components/dashboard/sidebar'
import { getCurrentUser } from '@/lib/session'

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  if (process.env.GITHUB_PAGES === 'true') {
    return <main className="min-h-screen px-5 py-8">{children}</main>
  }

  const user = await getCurrentUser()
  if (!user) redirect('/sign-in')

  return (
    <div className="min-h-screen md:grid md:grid-cols-[16rem_minmax(0,1fr)]">
      <Sidebar user={user} />
      <main className="min-w-0 px-5 py-6 md:px-8 md:py-8">{children}</main>
    </div>
  )
}
