import { ShieldCheck, User } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth, type UserRole } from '@/modules/core/auth/AuthContext'

export default function LoginPage() {
  const { loginAs } = useAuth()
  const navigate = useNavigate()
  const [role, setRole] = useState<UserRole>('usuario')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setError('')

    if (role === 'admin' && pin.trim() !== '1234') {
      setError('PIN de administrador incorrecto. Usa 1234 para ingresar en modo demo.')
      return
    }

    loginAs(role, name, email)
    navigate(role === 'admin' ? '/admin' : '/menu')
  }

  return (
    <main className="mx-auto max-w-lg px-4 py-12 sm:px-6">
      <div className="bg-card-editorial rounded-3xl p-7 shadow-xl sm:p-9">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-primary)]">Acceso a Bagatela</p>
        <h1 className="mt-2 text-3xl font-extrabold">Ingresa según tu rol</h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Entra como cliente para armar pedidos más rápido, o como administrador para gestionar la carta y los pedidos.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3" role="tablist" aria-label="Seleccionar rol">
          <button
            type="button"
            onClick={() => {
              setRole('usuario')
              setError('')
            }}
            className={`flex h-12 items-center justify-center gap-2 rounded-2xl border text-sm font-bold transition ${
              role === 'usuario'
                ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
            }`}
          >
            <User className="h-4 w-4" />
            Usuario
          </button>
          <button
            type="button"
            onClick={() => {
              setRole('admin')
              setError('')
            }}
            className={`flex h-12 items-center justify-center gap-2 rounded-2xl border text-sm font-bold transition ${
              role === 'admin'
                ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
            }`}
          >
            <ShieldCheck className="h-4 w-4" />
            Administrador
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">Nombre</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={role === 'admin' ? 'Administrador Bagatela' : 'Ej. Camila Pérez'}
              className="mt-1.5 h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-sm outline-none focus:border-[var(--accent-primary)]"
            />
          </label>

          <label className="block">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">Correo</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={role === 'admin' ? 'admin@bagatela.co' : 'cliente@bagatela.co'}
              className="mt-1.5 h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-sm outline-none focus:border-[var(--accent-primary)]"
            />
          </label>

          {role === 'admin' && (
            <label className="block">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                PIN de administrador (Demo: 1234)
              </span>
              <input
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="1234"
                required
                className="mt-1.5 h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-sm outline-none focus:border-[var(--accent-primary)]"
              />
            </label>
          )}

          {error && <p className="rounded-xl bg-red-500/10 px-3.5 py-2 text-xs font-semibold text-red-500">{error}</p>}

          <button
            type="submit"
            className="h-12 w-full rounded-full bg-[var(--accent-primary)] text-sm font-bold text-white transition hover:bg-[var(--accent-primary-hover)]"
          >
            {role === 'admin' ? 'Entrar al Panel Admin' : 'Continuar como Usuario'}
          </button>
        </form>
      </div>
    </main>
  )
}
