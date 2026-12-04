import { Info, LayoutDashboard, LogIn, LogOut, Menu, ShoppingBag, User, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { useStore } from '@/modules/menu/context/StoreContext'
import { ThemeToggle } from '../theme/ThemeToggle'
import { CartDrawer } from './CartDrawer'
import { InfoModal } from './InfoModal'

const LINKS = [
  { to: '/', label: 'Inicio' },
  { to: '/menu', label: 'Carta' },
  { to: '/pedidos', label: 'Mis pedidos' },
  { to: '/reservas', label: 'Reservas' },
  { to: '/nosotros', label: 'Nuestra cocina' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [infoOpen, setInfoOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const { user, isAdmin, logout } = useAuth()
  const { cartCount } = useStore()

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <img
              src="/images/logo-bagatela.png"
              alt="Logo La Bagatela Café"
              className="h-10 w-10 rounded-xl border border-[var(--border-subtle)] object-cover"
            />
            <div className="leading-tight">
              <span className="block text-xl font-extrabold tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
                Bagatela
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                Zipaquirá · Café
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1.5 lg:flex" aria-label="Navegación principal">
            {LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `inline-flex h-10 items-center rounded-full px-4 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-[var(--accent-primary)] text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            {isAdmin && (
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  `inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-sm font-bold transition ${
                    isActive
                      ? 'bg-[var(--accent-warm)] text-[#1C1411]'
                      : 'border border-[var(--accent-warm)]/50 text-[var(--accent-primary)] hover:bg-[var(--accent-warm)]/15'
                  }`
                }
              >
                <LayoutDashboard className="h-4 w-4" />
                Panel Admin
              </NavLink>
            )}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setInfoOpen(true)}
              aria-label="Información y horarios"
              title="Información, horarios y cobertura"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-xs font-bold text-[var(--text-primary)] transition hover:border-[var(--accent-primary)]"
            >
              <Info className="h-4 w-4 text-[var(--accent-primary)]" />
              <span className="hidden sm:inline">Info</span>
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label="Ver pedido"
              className="relative inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-xs font-bold transition hover:border-[var(--accent-primary)]"
            >
              <ShoppingBag className="h-4 w-4 text-[var(--accent-primary)]" />
              <span className="hidden sm:inline">Pedido</span>
              {cartCount > 0 && (
                <span className="inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-[var(--accent-primary)] px-1 text-[11px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            <ThemeToggle />

            {user ? (
              <div className="hidden items-center gap-1.5 sm:flex">
                <span className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)] px-3 text-xs font-bold">
                  <User className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  {user.role === 'admin' ? 'Admin' : 'Cliente'}
                </span>
                <button
                  type="button"
                  onClick={logout}
                  aria-label="Cerrar sesión"
                  title="Cerrar sesión"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] transition hover:text-red-500"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <Link
                to="/ingresar"
                className="hidden h-10 items-center gap-1.5 rounded-full bg-[var(--accent-primary)] px-4 text-xs font-bold text-white transition hover:bg-[var(--accent-primary-hover)] sm:inline-flex"
              >
                <LogIn className="h-3.5 w-3.5" />
                Ingresar
              </Link>
            )}

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="Abrir menú"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="border-t border-[var(--border-subtle)] px-4 py-3 lg:hidden">
            <nav className="flex flex-col gap-1.5">
              {LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-2.5 text-sm font-semibold ${
                      isActive ? 'bg-[var(--accent-primary)] text-white' : 'text-[var(--text-primary)]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              {isAdmin && (
                <NavLink
                  to="/admin"
                  onClick={() => setOpen(false)}
                  className="rounded-xl bg-[var(--accent-warm)]/20 px-4 py-2.5 text-sm font-bold text-[var(--accent-primary)]"
                >
                  Panel Admin
                </NavLink>
              )}
              {user ? (
                <button
                  type="button"
                  onClick={() => {
                    logout()
                    setOpen(false)
                  }}
                  className="rounded-xl border border-[var(--border-subtle)] px-4 py-2.5 text-left text-sm font-semibold text-red-500"
                >
                  Cerrar sesión ({user.role === 'admin' ? 'Admin' : 'Cliente'})
                </button>
              ) : (
                <NavLink
                  to="/ingresar"
                  onClick={() => setOpen(false)}
                  className="rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-bold text-white"
                >
                  Ingresar (Usuario / Admin)
                </NavLink>
              )}
            </nav>
          </div>
        )}
      </header>

      <InfoModal open={infoOpen} onClose={() => setInfoOpen(false)} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}
