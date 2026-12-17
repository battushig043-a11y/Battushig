'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowLeft, Building2, Camera, Download, LogIn, LogOut, MapPin, Plus, RotateCcw, Trash2, Users, X } from 'lucide-react'
import { Logo } from '@/components/logo'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

type Employee = {
  id: string
  name: string
  department: string
  position: string
}

type Attendance = {
  id: string
  employeeId: string
  employeeName: string
  type: 'in' | 'out'
  timestamp: string
  photo: string
  latitude: number | null
  longitude: number | null
  accuracy: number | null
}

const EMPLOYEE_KEY = 'ajiltan-clock-employees-v2'
const ATTENDANCE_KEY = 'ajiltan-clock-attendance-v2'
const BUSINESS_KEY = 'ajiltan-demo-business-v1'

const SAMPLE_EMPLOYEES: Employee[] = [
  { id: 'employee-1', name: 'Бат-Эрдэнэ', department: 'Захиргаа', position: 'Менежер' },
  { id: 'employee-2', name: 'Номин', department: 'Санхүү', position: 'Нягтлан бодогч' },
  { id: 'employee-3', name: 'Тэмүүлэн', department: 'Хүний нөөц', position: 'Мэргэжилтэн' },
]

function formatTime(value: string) {
  return new Intl.DateTimeFormat('mn-MN', { hour: '2-digit', minute: '2-digit' }).format(new Date(value))
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('mn-MN', { year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(value))
}

function readStored<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) as T : fallback
  } catch {
    return fallback
  }
}

export default function DemoPage() {
  const [employees, setEmployees] = useState<Employee[]>(SAMPLE_EMPLOYEES)
  const [attendance, setAttendance] = useState<Attendance[]>([])
  const [ready, setReady] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null)
  const [cameraReady, setCameraReady] = useState(false)
  const [cameraError, setCameraError] = useState<string | null>(null)
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null)
  const [liveLocation, setLiveLocation] = useState<{ latitude: number; longitude: number; accuracy: number } | null>(null)
  const [locationError, setLocationError] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [department, setDepartment] = useState('')
  const [position, setPosition] = useState('')
  const [businessName, setBusinessName] = useState('Миний байгууллага')
  const [businessDraft, setBusinessDraft] = useState('Миний байгууллага')
  const [now, setNow] = useState(new Date(0))
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  useEffect(() => {
    setEmployees(readStored(EMPLOYEE_KEY, SAMPLE_EMPLOYEES))
    setAttendance(readStored(ATTENDANCE_KEY, []))
    const storedBusiness = readStored(BUSINESS_KEY, 'Миний байгууллага')
    setBusinessName(storedBusiness)
    setBusinessDraft(storedBusiness)
    setReady(true)
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    if (ready) localStorage.setItem(EMPLOYEE_KEY, JSON.stringify(employees))
  }, [employees, ready])

  useEffect(() => {
    if (ready) localStorage.setItem(ATTENDANCE_KEY, JSON.stringify(attendance))
  }, [attendance, ready])

  useEffect(() => {
    if (ready) localStorage.setItem(BUSINESS_KEY, businessName)
  }, [businessName, ready])

  useEffect(() => {
    if (!selectedEmployee) return

    if (!navigator.geolocation) {
      setLocationError('Энэ хөтөч байршил дэмжихгүй байна.')
      return
    }

    setLocationError(null)
    const watcher = navigator.geolocation.watchPosition(
      (position) => {
        setLiveLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        })
        setLocationError(null)
      },
      () => setLocationError('Байршлын зөвшөөрөл өгнө үү. Байршил баталгаажтал бүртгэх боломжгүй.'),
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 10000 },
    )

    return () => navigator.geolocation.clearWatch(watcher)
  }, [selectedEmployee])

  useEffect(() => {
    if (!selectedEmployee) {
      streamRef.current?.getTracks().forEach((track) => track.stop())
      streamRef.current = null
      return
    }

    let cancelled = false
    setCameraReady(false)
    setCameraError(null)

    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError('Энэ хөтөч камера ашиглах боломжгүй байна.')
      return
    }

    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: 'user', width: { ideal: 1280 } }, audio: false })
      .then((stream) => {
        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop())
          return
        }
        streamRef.current = stream
        if (videoRef.current) videoRef.current.srcObject = stream
      })
      .catch(() => {
        if (!cancelled) setCameraError('Камерын зөвшөөрөл өгч, хуудсыг дахин ачаална уу.')
      })

    return () => {
      cancelled = true
      streamRef.current?.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
  }, [selectedEmployee])

  function isWorking(employeeId: string) {
    const latest = attendance
      .filter((record) => record.employeeId === employeeId)
      .sort((a, b) => b.timestamp.localeCompare(a.timestamp))[0]
    return latest?.type === 'in'
  }

  function addEmployee(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const cleanName = name.trim()
    const cleanDepartment = department.trim()
    const cleanPosition = position.trim()
    if (!cleanName || !cleanDepartment || !cleanPosition) return

    setEmployees((current) => [
      { id: crypto.randomUUID(), name: cleanName, department: cleanDepartment, position: cleanPosition },
      ...current,
    ])
    setName('')
    setDepartment('')
    setPosition('')
  }

  function capturePhoto() {
    const video = videoRef.current
    if (!video?.videoWidth || !video.videoHeight) return

    const width = Math.min(720, video.videoWidth)
    const height = Math.round(width * video.videoHeight / video.videoWidth)
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const context = canvas.getContext('2d')
    if (!context) {
      setCameraError('Зураг боловсруулах боломжгүй байна.')
      return
    }

    context.drawImage(video, 0, 0, width, height)
    setCapturedPhoto(canvas.toDataURL('image/jpeg', 0.72))
  }

  function confirmAttendance() {
    if (!selectedEmployee || !capturedPhoto || !liveLocation) {
      setLocationError('Байршил баталгаажтал бүртгэх боломжгүй.')
      return
    }

    const type = isWorking(selectedEmployee.id) ? 'out' : 'in'
    setAttendance((current) => [{
      id: crypto.randomUUID(),
      employeeId: selectedEmployee.id,
      employeeName: selectedEmployee.name,
      type,
      timestamp: new Date().toISOString(),
      photo: capturedPhoto,
      latitude: liveLocation.latitude,
      longitude: liveLocation.longitude,
      accuracy: liveLocation.accuracy,
    }, ...current])
    closeCamera()
  }

  function closeCamera() {
    setSelectedEmployee(null)
    setLiveLocation(null)
    setLocationError(null)
    setCapturedPhoto(null)
    setCameraReady(false)
    setCameraError(null)
  }

  function saveBusiness(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const cleanName = businessDraft.trim()
    if (!cleanName) return
    setBusinessName(cleanName)
  }

  function resetDemo() {
    setEmployees(SAMPLE_EMPLOYEES)
    setAttendance([])
    setBusinessName('Миний байгууллага')
    setBusinessDraft('Миний байгууллага')
  }

  function exportCsv(scope: 'today' | 'all') {
    const localDateKey = (value: string | Date) => {
      const date = typeof value === 'string' ? new Date(value) : value
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      return `${year}-${month}-${day}`
    }

    const records = scope === 'today'
      ? attendance.filter((record) => localDateKey(record.timestamp) === localDateKey(now))
      : attendance

    const escapeCell = (value: string | number | null) => {
      const text = value === null ? '' : String(value)
      return '"' + (text.replace(/^[=+@-]/, "'$&").replace(/"/g, '""')) + '"'
    }
    const rows = records.map((record) => [
      record.employeeName,
      record.type === 'in' ? 'Ирсэн' : 'Явсан',
      formatDate(record.timestamp),
      formatTime(record.timestamp),
      record.latitude,
      record.longitude,
      record.accuracy,
      record.latitude !== null && record.longitude !== null
        ? `https://www.google.com/maps?q=${record.latitude},${record.longitude}`
        : '',
    ])
    const csv = '\uFEFF' + [['Нэр', 'Төрөл', 'Огноо', 'Цаг', 'Өргөрөг', 'Уртраг', 'Нарийвчлал (м)', 'Газрын зураг'], ...rows]
      .map((row) => row.map(escapeCell).join(','))
      .join('\r\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `ajiltan-irts-${scope}-${localDateKey(now)}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  const presentCount = employees.filter((employee) => isWorking(employee.id)).length

  return (
    <div className="min-h-screen bg-background">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-5">
        <Logo />
        <Button variant="outline" render={<Link href="/" />} nativeButton={false}>
          <ArrowLeft aria-hidden="true" /> Нүүр
        </Button>
      </header>

      <main className="mx-auto w-full max-w-7xl px-6 pb-12 pt-5">
        <div className="flex flex-wrap items-end justify-between gap-5 border-b border-border pb-7">
          <div>
            <p className="mb-2 text-sm font-medium text-accent">БИЗНЕСИЙН ДЕМО</p>
            <h1 className="font-display text-3xl font-semibold">{businessName}</h1>
            <p className="mt-2 text-sm text-muted-foreground tabular-nums">
              {now.toLocaleDateString('mn-MN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })} · {now.toLocaleTimeString('mn-MN')}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              onClick={() => exportCsv('today')}
              disabled={!attendance.some((record) => {
                const date = new Date(record.timestamp)
                return date.getFullYear() === now.getFullYear()
                  && date.getMonth() === now.getMonth()
                  && date.getDate() === now.getDate()
              })}
            >
              <Download aria-hidden="true" /> Өнөөдрийн Excel
            </Button>
            <Button variant="ghost" onClick={() => exportCsv('all')} disabled={!attendance.length}>
              <Download aria-hidden="true" /> Бүх бүртгэл
            </Button>
            <Button variant="ghost" onClick={resetDemo}>
              <RotateCcw aria-hidden="true" /> Сэргээх
            </Button>
          </div>
        </div>

        <section id="business" className="scroll-mt-6 border-b border-border py-5">
          <form onSubmit={saveBusiness} className="flex flex-wrap items-end gap-3">
            <label className="min-w-64 flex-1 text-sm">
              Байгууллагын нэр
              <Input
                className="mt-1.5"
                value={businessDraft}
                onChange={(event) => setBusinessDraft(event.target.value)}
                required
              />
            </label>
            <Button type="submit"><Building2 aria-hidden="true" /> Бизнесийг тохируулах</Button>
          </form>
        </section>

        <section className="grid gap-4 py-6 sm:grid-cols-3">
          <div className="border-l-2 border-primary pl-4"><p className="text-sm text-muted-foreground">Нийт ажилтан</p><p className="mt-1 font-display text-2xl">{employees.length}</p></div>
          <div className="border-l-2 border-emerald-400 pl-4"><p className="text-sm text-muted-foreground">Ажил дээр</p><p className="mt-1 font-display text-2xl">{presentCount}</p></div>
          <div className="border-l-2 border-accent pl-4"><p className="text-sm text-muted-foreground">Өнөөдрийн бүртгэл</p><p className="mt-1 font-display text-2xl">{attendance.filter((record) => {
            const date = new Date(record.timestamp)
            return date.getFullYear() === now.getFullYear()
              && date.getMonth() === now.getMonth()
              && date.getDate() === now.getDate()
          }).length}</p></div>
        </section>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <section>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-lg">Ажилтнууд</h2>
              <span className="text-sm text-muted-foreground">Зурагтай ирц</span>
            </div>
            <div className="border-y border-border">
              {employees.map((employee) => {
                const working = isWorking(employee.id)
                const latest = attendance.find((record) => record.employeeId === employee.id)
                return (
                  <div key={employee.id} className="grid gap-3 border-b border-border py-4 last:border-0 sm:grid-cols-[minmax(0,1fr)_8rem_7rem] sm:items-center">
                    <div>
                      <p className="font-medium">{employee.name}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{employee.department} · {employee.position}</p>
                    </div>
                    <div>
                      <p className={working ? 'text-sm text-emerald-400' : 'text-sm text-muted-foreground'}>{working ? 'Ажил дээр' : 'Гарсан'}</p>
                      {latest && <p className="mt-1 text-xs text-muted-foreground">{formatTime(latest.timestamp)}</p>}
                    </div>
                    <Button
                      size="sm"
                      variant={working ? 'outline' : 'default'}
                      onClick={() => { setCapturedPhoto(null); setSelectedEmployee(employee) }}
                    >
                      {working ? <LogOut aria-hidden="true" /> : <LogIn aria-hidden="true" />}
                      {working ? 'Явсан' : 'Ирсэн'}
                    </Button>
                  </div>
                )
              })}
            </div>
          </section>

          <aside className="border-t border-border pt-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <div className="mb-4"><h2 className="font-display text-lg">Ажилтан нэмэх</h2></div>
            <form onSubmit={addEmployee} className="flex flex-col gap-3">
              <label className="text-sm">Нэр<Input className="mt-1.5" value={name} onChange={(event) => setName(event.target.value)} required /></label>
              <label className="text-sm">Хэлтэс<Input className="mt-1.5" value={department} onChange={(event) => setDepartment(event.target.value)} required /></label>
              <label className="text-sm">Албан тушаал<Input className="mt-1.5" value={position} onChange={(event) => setPosition(event.target.value)} required /></label>
              <Button type="submit"><Plus aria-hidden="true" /> Нэмэх</Button>
            </form>
          </aside>
        </div>

        <section className="mt-10">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-lg">Сүүлийн бүртгэл</h2>
            {attendance.length > 0 && (
              <Button variant="ghost" size="sm" onClick={() => setAttendance([])}><Trash2 aria-hidden="true" /> Бүх бүртгэл устгах</Button>
            )}
          </div>
          {attendance.length === 0 ? (
            <p className="border-y border-border py-8 text-sm text-muted-foreground">Бүртгэл хоосон байна.</p>
          ) : (
            <div className="border-y border-border">
              {attendance.slice(0, 12).map((record) => (
                <div key={record.id} className="flex items-center gap-3 border-b border-border py-3 last:border-0">
                  <img src={record.photo} alt="" className="size-14 rounded-md object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{record.employeeName}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{formatDate(record.timestamp)} · {formatTime(record.timestamp)}</p>
                    {record.latitude !== null && record.longitude !== null ? (
                      <a
                        href={`https://www.google.com/maps?q=${record.latitude},${record.longitude}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 block text-xs text-primary"
                      >
                        Байршил: ±{record.accuracy ? Math.round(record.accuracy) : '?'} м
                      </a>
                    ) : null}
                  </div>
                  <span className={record.type === 'in' ? 'text-sm text-emerald-400' : 'text-sm text-accent'}>{record.type === 'in' ? 'Ирсэн' : 'Явсан'}</span>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {selectedEmployee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" role="dialog" aria-modal="true">
          <section className="w-full max-w-xl border border-border bg-card p-5 shadow-2xl">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div><h2 className="font-display text-lg">{isWorking(selectedEmployee.id) ? 'Явсан' : 'Ирсэн'} бүртгэл</h2><p className="mt-1 text-sm text-muted-foreground">{selectedEmployee.name}</p></div>
              <Button variant="ghost" size="icon" aria-label="Хаах" onClick={closeCamera}><X aria-hidden="true" /></Button>
            </div>
            <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-black">
              <video ref={videoRef} autoPlay playsInline muted onCanPlay={() => setCameraReady(true)} className={`h-full w-full object-contain ${capturedPhoto ? 'invisible' : ''}`} />
              {capturedPhoto && <img src={capturedPhoto} alt="Бүртгэлийн урьдчилсан зураг" className="absolute inset-0 h-full w-full object-contain" />}
              {!cameraReady && !cameraError && <p className="absolute text-sm text-muted-foreground">Камер ачаалж байна…</p>}
            </div>
            {cameraError && <p role="alert" className="mt-3 text-sm text-destructive">{cameraError}</p>}
            <div className="mt-3 border-y border-border py-3">
              <div className="flex items-center gap-2 text-sm">
                <MapPin className={liveLocation ? 'size-4 text-emerald-400' : 'size-4 text-destructive'} aria-hidden="true" />
                {liveLocation ? (
                  <span>
                    <strong className="font-medium tabular-nums">{liveLocation.latitude.toFixed(5)}, {liveLocation.longitude.toFixed(5)}</strong>
                    <span className="ml-2 text-muted-foreground">Нарийвчлал ±{Math.round(liveLocation.accuracy)} м</span>
                  </span>
                ) : (
                  <span className="text-muted-foreground">Байршил баталгаажуулж байна…</span>
                )}
              </div>
              {locationError && <p role="alert" className="mt-2 text-sm text-destructive">{locationError}</p>}
            </div>
            <div className="mt-4 flex justify-end gap-2">
              {capturedPhoto ? (
                <>
                  <Button variant="outline" onClick={() => setCapturedPhoto(null)}><Camera aria-hidden="true" /> Дахин авах</Button>
                  <Button onClick={confirmAttendance} disabled={!liveLocation}><Camera aria-hidden="true" /> Бүртгэх</Button>
                </>
              ) : (
                <Button onClick={capturePhoto} disabled={!cameraReady}><Camera aria-hidden="true" /> Зураг авах</Button>
              )}
            </div>
          </section>
        </div>
      )}
    </div>
  )
}
