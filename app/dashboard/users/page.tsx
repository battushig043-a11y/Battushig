import { listUsers, toggleUserRole } from '@/app/actions/users'
import { Button } from '@/components/ui/button'
import { formatDate } from '@/lib/time'

export default async function UsersPage() {
  if (process.env.GITHUB_PAGES === 'true') {
    return <div className="mx-auto max-w-7xl"><a href="/demo" className="text-primary underline">Демо ажилтны самбарт очих</a></div>
  }

  const users = await listUsers()

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
      <div>
        <p className="text-sm font-medium text-accent">ХЭРЭГЛЭГЧИД</p>
        <h1 className="mt-1 font-display text-2xl font-semibold">Системийн хэрэглэгчид</h1>
      </div>
      <div className="overflow-x-auto rounded-2xl border bg-card">
        <table className="w-full min-w-[620px] text-left text-sm">
          <thead className="border-b text-xs text-muted-foreground">
            <tr>
              <th className="px-5 py-3 font-medium">Нэр</th>
              <th className="px-5 py-3 font-medium">Имэйл</th>
              <th className="px-5 py-3 font-medium">Эрх</th>
              <th className="px-5 py-3 font-medium">Бүртгэгдсэн</th>
              <th className="px-5 py-3 text-right font-medium">Үйлдэл</th>
            </tr>
          </thead>
          <tbody>
            {users.map((item) => (
              <tr key={item.id} className="border-b last:border-0">
                <td className="px-5 py-4 font-medium">{item.name}</td>
                <td className="px-5 py-4 text-muted-foreground">{item.email}</td>
                <td className="px-5 py-4">{item.role === 'admin' ? 'Админ' : 'Хэрэглэгч'}</td>
                <td className="px-5 py-4 text-muted-foreground">{formatDate(item.createdAt)}</td>
                <td className="px-5 py-4 text-right">
                  <form action={toggleUserRole.bind(null, item.id)}>
                    <Button type="submit" variant="outline" size="sm">Эрх солих</Button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
