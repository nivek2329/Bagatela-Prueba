import { CheckCircle2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'

export default function ReservasPage() {
  const [nombre, setNombre] = useState('')
  const [personas, setPersonas] = useState('2')
  const [fecha, setFecha] = useState('')
  const [hora, setHora] = useState('10:00')
  const [confirmado, setConfirmado] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!nombre.trim() || !fecha) return
    setConfirmado(true)
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-primary)]">Tu mesa en Bagatela</p>
      <h1 className="mt-2 text-4xl font-extrabold">Reservas</h1>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">
        Reserva en menos de un minuto para desayunos, tardes de café o momentos especiales.
      </p>

      {confirmado ? (
        <div className="bg-card-editorial mt-8 rounded-3xl p-8 text-center">
          <CheckCircle2 className="mx-auto h-12 w-12 text-[var(--tone-olive)]" />
          <h2 className="mt-4 text-2xl font-bold">¡Mesa reservada!</h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Te esperamos, <strong>{nombre}</strong>, el <strong>{fecha}</strong> a las <strong>{hora}</strong> ({personas} personas).
          </p>
          <button
            type="button"
            onClick={() => setConfirmado(false)}
            className="mt-6 h-11 rounded-full bg-[var(--accent-primary)] px-6 text-sm font-bold text-white"
          >
            Hacer otra reserva
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-card-editorial mt-8 space-y-5 rounded-3xl p-6 sm:p-8">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
              Nombre completo
            </label>
            <input
              type="text"
              required
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej. Valeria Gómez"
              className="mt-2 h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)] px-4 text-sm outline-none focus:border-[var(--accent-primary)]"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">Personas</label>
              <select
                value={personas}
                onChange={(e) => setPersonas(e.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)] px-3 text-sm"
              >
                {['1', '2', '3', '4', '6', '8'].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">Fecha</label>
              <input
                type="date"
                required
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)] px-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">Hora</label>
              <input
                type="time"
                required
                value={hora}
                onChange={(e) => setHora(e.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)] px-3 text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            className="h-12 w-full rounded-full bg-[var(--accent-primary)] text-sm font-bold text-white transition hover:bg-[var(--accent-primary-hover)]"
          >
            Confirmar reserva
          </button>
        </form>
      )}
    </main>
  )
}
