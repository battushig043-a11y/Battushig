'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { authClient } from '@/lib/auth-client'
import { createBusiness } from '@/app/actions/businesses'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function AuthForm({ mode }: { mode: 'sign-in' | 'sign-up' }) {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)
  const isSignUp = mode === 'sign-up'

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setPending(true)
    const form = new FormData(event.currentTarget)
    const email = String(form.get('email'))
    const password = String(form.get('password'))
    const result = isSignUp
      ? await authClient.signUp.email({ email, password, name: String(form.get('name')) })
      : await authClient.signIn.email({ email, password })
    setPending(false)
    if (result.error) {
      setError(isSignUp ? 'Бүртгэл амжилтгүй боллоо. Мэдээллээ шалгана уу.' : 'Имэйл эсвэл нууц үг буруу байна.')
      return
    }
    if (isSignUp) {
      await createBusiness(String(form.get('businessName') ?? ''))
    }
    router.push('/dashboard')
    router.refresh()
  }

  return (
    <form onSubmit={onSubmit} className="flex w-full flex-col gap-5">
      {isSignUp && (
        <>
          <div className="flex flex-col gap-2">
            <Label htmlFor="name">Таны нэр</Label>
            <Input id="name" name="name" required minLength={2} autoComplete="name" className="h-11" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="businessName">Байгууллагын нэр</Label>
            <Input id="businessName" name="businessName" required minLength={2} className="h-11" />
          </div>
        </>
      )}
      <div className="flex flex-col gap-2">
        <Label htmlFor="email">Имэйл</Label>
        <Input id="email" name="email" type="email" required autoComplete="email" className="h-11" />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="password">Нууц үг</Label>
        <Input
          id="password"
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete={isSignUp ? 'new-password' : 'current-password'}
          className="h-11"
        />
      </div>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <Button type="submit" disabled={pending} className="h-11">
        {pending ? 'Түр хүлээнэ үү...' : isSignUp ? 'Бүртгүүлэх' : 'Нэвтрэх'}
      </Button>
      <p className="text-center text-sm text-muted-foreground">
        {isSignUp ? 'Бүртгэлтэй юу? ' : 'Бүртгэлгүй юу? '}
        <Link href={isSignUp ? '/sign-in' : '/sign-up'} className="font-medium text-primary hover:underline">
          {isSignUp ? 'Нэвтрэх' : 'Бүртгүүлэх'}
        </Link>
      </p>
    </form>
  )
}
