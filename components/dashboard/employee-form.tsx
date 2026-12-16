'use client'

import { useActionState, useEffect, useRef } from 'react'
import { UserPlus } from 'lucide-react'
import { createEmployee, type FormState } from '@/app/actions/employees'
import { DEPARTMENTS } from '@/lib/constants'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const FIELDS = [
  { name: 'fullName', label: 'Овог нэр', type: 'text', required: true },
  { name: 'email', label: 'Имэйл', type: 'email', required: true },
  { name: 'phone', label: 'Утас', type: 'tel', required: false },
  { name: 'position', label: 'Албан тушаал', type: 'text', required: true },
  { name: 'salary', label: 'Цалин (₮)', type: 'number', required: true },
] as const

export function EmployeeForm() {
  const formRef = useRef<HTMLFormElement>(null)
  const [state, action, pending] = useActionState<FormState, FormData>(createEmployee, null)

  useEffect(() => {
    if (state?.ok) formRef.current?.reset()
  }, [state])

  return (
    <section aria-labelledby="new-employee" className="flex flex-col gap-5 rounded-2xl border bg-card p-6">
      <h2 id="new-employee" className="flex items-center gap-2 font-display text-lg font-semibold">
        <UserPlus className="size-5 text-accent" aria-hidden="true" />
        Шинэ ажилтан бүртгэх
      </h2>
      <form ref={formRef} action={action} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FIELDS.map((field) => (
          <div key={field.name} className="flex flex-col gap-2">
            <Label htmlFor={field.name}>{field.label}</Label>
            <Input
              id={field.name}
              name={field.name}
              type={field.type}
              required={field.required}
              min={field.type === 'number' ? 0 : undefined}
              className="h-10 bg-background"
            />
          </div>
        ))}
        <div className="flex flex-col gap-2">
          <Label htmlFor="department">Хэлтэс</Label>
          <select
            id="department"
            name="department"
            required
            className="h-10 rounded-lg border bg-background px-3 text-sm text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {DEPARTMENTS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-wrap items-center gap-4 sm:col-span-2 lg:col-span-3">
          <Button type="submit" disabled={pending} className="h-10 px-5">
            {pending ? 'Хадгалж байна...' : 'Бүртгэх'}
          </Button>
          {state && (
            <p role="status" className={state.ok ? 'text-sm text-accent' : 'text-sm text-destructive'}>
              {state.message}
            </p>
          )}
        </div>
      </form>
    </section>
  )
}
