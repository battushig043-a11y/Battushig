'use client'

import Link from 'next/link'
import { useEffect, useState, type FormEvent } from 'react'
import { ArrowLeft, Clock3, RotateCcw, Users } from 'lucide-react'
import { Logo } from '@/components/logo'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

type DemoEmployee = {
  id: string
  name: string
  department: string
  position: string
  clockedInAt: string | null
}

const STORAGE_KEY = 'ajiltan-browser-demo-v1'

const SAMPLE_EMPLOYEES: DemoEmployee[] = [
  { id: 'demo-1', name: 'Бат-Эрдэнэ', department: 'Захиргаа', position: 'Менежер', clockedInAt: null },
  { id: 'demo-2', name: 'Номин', department: 'Санхүү', position: 'Нягтлан бодогч', clockedInAt: null },
  { id: 'demo-3', name: 'Тэмүүлэн', department: 'Хүний нөөц', position: 'Мэргэжилтэн', clockedInAt: null },
]

function readEmployees(): DemoEmployee[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return SAMPLE_EMPLOYEES
    const parsed: unknown = JSON.parse(stored)
    if (
      Array.isArray(parsed) &&
      parsed.every(
        (item) =>
          item &&
          typeof item.id === 'string' &&
          typeof item.name === 'string' &&
          typeof item.department === 'string' &&
          typeof item.position === 'string' &&
          (typeof item.clockedInAt === 'string' || item.clockedInAt === null),
      )
    ) {
      return parsed
    }
  } catch {
    return SAMPLE_EMPLOYEES
  }
  return SAMPLE_EMPLOYEES
}

function formatTime(value: string) {
  return new Intl.DateTimeFormat('mn-MN', { hour: '2-digit', minute: '2-digit' }).format(new Date(value))
}

export default function DemoPage() {
  const [employees, setEmployees] = useState(SAMPLE_EMPLOYEES)
  const [isReady, setIsReady] = useState(false)
  const [name, setName] = useState('')
  const [department, setDepartment] = useState('')
  const [position, setPosition] = useState('')

  useEffect(() => {
    setEmployees(readEmployees())
    setIsReady(true)
  }, [])

  useEffect(() => {
    if (isReady) localStorage.setItem(STORAGE_KEY, JSON.stringify(employees))
  }, [employees, isReady])

  function addEmployee(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const cleanName = name.trim()
    const cleanDepartment = department.trim()
    const cleanPosition = position.trim()
    if (!cleanName || !cleanDepartment || !cleanPosition) return

    setEmployees((current) => [
      { id: crypto.randomUUID(), name: cleanName, department: cleanDepartment, position: cleanPosition, clockedInAt: null },
      ...current,
    ])
    setName('')
    setDepartment('')
    setPosition('')
  }

  function toggleAttendance(id: string) {
    setEmployees((current) =>
      current.map((employee) =>
        employee.id === id
          ? { ...employee, clockedInAt: employee.clockedInAt ? null : new Date().toISOString() }
          : employee,
      ),
    )
  }

  function resetDemo() {
    setEmployees(SAMPLE_EMPLOYEES)
  }

  const presentCount = employees.filter((employee) => employee.clockedInAt).length

  return (
    <div className="min-h-screen">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-6 py-5">
        <Logo />
        <Button variant="outline" render={<Link href="/" />} nativeButton={false}>
          <ArrowLeft aria-hidden="true" />
          Нүүр хуудас
        </Button>
      </header>
      <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 pb-12 pt-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-accent">ТУРШИЛТЫН ХУВИЛБАР</p>
            <h1 className="font-display text-3xl font-semibold">Ажилтны самбар</h1>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Энэ бол жишээ өгөгдөлтэй демо. Нэмсэн ажилтан, ирцийн өөрчлөлт зөвхөн энэ хөтөчид хадгалагдана.
            </p>
          </div>
          <Button variant="ghost" onClick={resetDemo}>
            <RotateCcw aria-hidden="true" />
            Жишээ өгөгдөл сэргээх
          </Button>
        </div>

        <section aria-label="Үзүүлэлтүүд" className="grid gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-4 border-y border-border py-5">
            <Users className="size-5 text-primary" aria-hidden="true" />
            <div>
              <p className="text-sm text-muted-foreground">Нийт ажилтан</p>
              <p className="font-display text-2xl font-semibold tabular-nums" aria-live="polite">{employees.length}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 border-y border-border py-5">
            <Clock3 className="size-5 text-accent" aria-hidden="true" />
            <div>
              <p className="text-sm text-muted-foreground">Ирсэн</p>
              <p className="font-display text-2xl font-semibold tabular-nums" aria-live="polite">{presentCount}</p>
            </div>
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="flex flex-col gap-4">
            <div>
              <h2 className="font-display text-lg font-semibold">Ажилтнууд</h2>
              <p className="mt-1 text-sm text-muted-foreground">Ирсэн, гарсан цагийг туршиж тэмдэглээрэй.</p>
            </div>
            <div className="overflow-x-auto border-y border-border">
              <table className="w-full min-w-[620px] text-left text-sm">
                <thead className="border-b border-border text-xs text-muted-foreground">
                  <tr>
                    <th scope="col" className="px-3 py-3 font-medium">Ажилтан</th>
                    <th scope="col" className="px-3 py-3 font-medium">Хэлтэс</th>
                    <th scope="col" className="px-3 py-3 font-medium">Төлөв</th>
                    <th scope="col" className="px-3 py-3 font-medium">Цаг</th>
                    <th scope="col" className="px-3 py-3 font-medium"><span className="sr-only">Үйлдэл</span></th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((employee) => (
                    <tr key={employee.id} className="border-b border-border last:border-0">
                      <td className="px-3 py-4">
                        <span className="block font-medium">{employee.name}</span>
                        <span className="text-xs text-muted-foreground">{employee.position}</span>
                      </td>
                      <td className="px-3 py-4 text-muted-foreground">{employee.department}</td>
                      <td className="px-3 py-4">
                        <span className={employee.clockedInAt ? 'text-emerald-400' : 'text-muted-foreground'}>
                          {employee.clockedInAt ? 'Ирсэн' : 'Ирээгүй'}
                        </span>
                      </td>
                      <td className="px-3 py-4 tabular-nums text-muted-foreground">
                        {employee.clockedInAt ? formatTime(employee.clockedInAt) : '—'}
                      </td>
                      <td className="px-3 py-4 text-right">
                        <Button size="sm" variant={employee.clockedInAt ? 'outline' : 'default'} onClick={() => toggleAttendance(employee.id)}>
                          {employee.clockedInAt ? 'Гарах' : 'Ирэх'}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <form onSubmit={addEmployee} className="flex flex-col gap-4 border-t border-border pt-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <div>
              <h2 className="font-display text-lg font-semibold">Ажилтан нэмэх</h2>
              <p className="mt-1 text-sm text-muted-foreground">Мэдээлэл зөвхөн энэ хөтөчид хадгалагдана.</p>
            </div>
            <label className="flex flex-col gap-1.5 text-sm">
              Нэр
              <Input value={name} onChange={(event) => setName(event.target.value)} placeholder="Ажилтны нэр" required />
            </label>
            <label className="flex flex-col gap-1.5 text-sm">
              Хэлтэс
              <Input value={department} onChange={(event) => setDepartment(event.target.value)} placeholder="Жишээ: Санхүү" required />
            </label>
            <label className="flex flex-col gap-1.5 text-sm">
              Албан тушаал
              <Input value={position} onChange={(event) => setPosition(event.target.value)} placeholder="Албан тушаал" required />
            </label>
            <Button type="submit">Нэмэх</Button>
          </form>
        </section>
      </main>
    </div>
  )
}