'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowLeft, Camera, Clock3, RotateCcw, Users, X } from 'lucide-react'
import { Logo } from '@/components/logo'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

type DemoEmployee = {
  id: string
  name: string
  department: string
  position: string
  clockedInAt: string | null
  clockInPhoto?: string | null
}

const STORAGE_KEY = 'ajiltan-browser-demo-v1'

const SAMPLE_EMPLOYEES: DemoEmployee[] = [
  { id: 'demo-1', name: 'Бат-Эрдэнэ', department: 'Захиргаа', position: 'Менежер', clockedInAt: null, clockInPhoto: null },
  { id: 'demo-2', name: 'Номин', department: 'Санхүү', position: 'Нягтлан бодогч', clockedInAt: null, clockInPhoto: null },
  { id: 'demo-3', name: 'Тэмүүлэн', department: 'Хүний нөөц', position: 'Мэргэжилтэн', clockedInAt: null, clockInPhoto: null },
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
          (typeof item.clockedInAt === 'string' || item.clockedInAt === null) &&
          (item.clockInPhoto === undefined || typeof item.clockInPhoto === 'string' || item.clockInPhoto === null),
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
  const [clockInEmployeeId, setClockInEmployeeId] = useState<string | null>(null)
  const [cameraReady, setCameraReady] = useState(false)
  const [cameraError, setCameraError] = useState<string | null>(null)
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    setEmployees(readEmployees())
    setIsReady(true)
  }, [])

  useEffect(() => {
    if (isReady) localStorage.setItem(STORAGE_KEY, JSON.stringify(employees))
  }, [employees, isReady])

  useEffect(() => {
    if (!clockInEmployeeId) return

    let cancelled = false
    let stream: MediaStream | null = null

    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError('Энэ хөтөч камер ашиглах боломжгүй байна.')
      return
    }

    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false })
      .then((cameraStream) => {
        if (cancelled) {
          cameraStream.getTracks().forEach((track) => track.stop())
          return
        }
        stream = cameraStream
        if (videoRef.current) videoRef.current.srcObject = cameraStream
      })
      .catch(() => {
        if (!cancelled) setCameraError('Камерын зөвшөөрөл өгч, дахин оролдоно уу.')
      })

    return () => {
      cancelled = true
      stream?.getTracks().forEach((track) => track.stop())
    }
  }, [clockInEmployeeId])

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

  function requestClockIn(id: string) {
    setCameraError(null)
    setCapturedPhoto(null)
    setCameraReady(false)
    setClockInEmployeeId(id)
  }

  function capturePhoto() {
    const video = videoRef.current
    if (!video?.videoWidth || !video.videoHeight) return

    const maxDimension = 640
    const scale = Math.min(1, maxDimension / Math.max(video.videoWidth, video.videoHeight))
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(video.videoWidth * scale)
    canvas.height = Math.round(video.videoHeight * scale)
    const context = canvas.getContext('2d')
    if (!context) {
      setCameraError('Зураг боловсруулах боломжгүй байна.')
      return
    }
    context.drawImage(video, 0, 0, canvas.width, canvas.height)
    setCapturedPhoto(canvas.toDataURL('image/jpeg', 0.7))
  }

  function confirmClockIn() {
    if (!clockInEmployeeId || !capturedPhoto) return
    setEmployees((current) =>
      current.map((employee) =>
        employee.id === clockInEmployeeId
          ? { ...employee, clockedInAt: new Date().toISOString(), clockInPhoto: capturedPhoto }
          : employee,
      ),
    )
    setClockInEmployeeId(null)
    setCapturedPhoto(null)
  }

  function closeClockIn() {
    setClockInEmployeeId(null)
    setCapturedPhoto(null)
    setCameraError(null)
  }

  function clockOut(id: string) {
    setEmployees((current) =>
      current.map((employee) =>
        employee.id === id
          ? { ...employee, clockedInAt: null, clockInPhoto: null }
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
                        {employee.clockInPhoto && (
                          <img
                            src={employee.clockInPhoto}
                            alt={`${employee.name}-ий ирцийн зураг`}
                            className="mt-2 size-12 rounded-md object-cover"
                          />
                        )}
                      </td>
                      <td className="px-3 py-4 tabular-nums text-muted-foreground">
                        {employee.clockedInAt ? formatTime(employee.clockedInAt) : '—'}
                      </td>
                      <td className="px-3 py-4 text-right">
                        {employee.clockedInAt ? (
                          <Button size="sm" variant="outline" onClick={() => clockOut(employee.id)}>Гарах</Button>
                        ) : (
                          <Button size="sm" onClick={() => requestClockIn(employee.id)}>Ирэх</Button>
                        )}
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
      {clockInEmployeeId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4" role="dialog" aria-modal="true" aria-labelledby="clock-in-title">
          <section className="flex w-full max-w-lg flex-col gap-4 border border-border bg-card p-5 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="clock-in-title" className="font-display text-lg font-semibold">Ирэх цаг бүртгэх зураг</h2>
                <p className="mt-1 text-sm text-muted-foreground">Ирц бүртгэхийн өмнө зураг авах шаардлагатай.</p>
              </div>
              <Button variant="ghost" size="icon" aria-label="Хаах" onClick={closeClockIn}>
                <X aria-hidden="true" />
              </Button>
            </div>
            <div className="relative flex min-h-56 items-center justify-center overflow-hidden bg-black">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                onCanPlay={() => setCameraReady(true)}
                className={`max-h-[55vh] w-full object-contain ${capturedPhoto ? 'invisible' : ''}`}
              />
              {capturedPhoto && (
                <img
                  src={capturedPhoto}
                  alt="Ирцийн зурагны урьдчилсан харагдац"
                  className="absolute inset-0 max-h-[55vh] h-full w-full object-contain"
                />
              )}
            </div>
            {cameraError && <p role="alert" className="text-sm text-destructive">{cameraError}</p>}
            <div className="flex flex-wrap justify-end gap-2">
              {capturedPhoto ? (
                <>
                  <Button variant="outline" onClick={() => setCapturedPhoto(null)}>Дахин зураг авах</Button>
                  <Button onClick={confirmClockIn}>Зурагтай бүртгэх</Button>
                </>
              ) : (
                <Button onClick={capturePhoto} disabled={!cameraReady}>
                  <Camera aria-hidden="true" />
                  Зураг авах
                </Button>
              )}
            </div>
          </section>
        </div>
      )}
    </div>
  )
}