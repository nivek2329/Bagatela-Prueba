import { ArrowRight, Bike, Check, Clock, MessageCircle, PackageCheck, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BUSINESS_INFO } from '@/modules/core/config/businessInfo'
import { useStore, type OrderStatus } from '@/modules/menu/context/StoreContext'

function getStepIndex(status: OrderStatus): number {
  if (status === 'Pendiente') return 0
  if (status === 'En preparación') return 1
  return 3 // Entregado
}

export default function PedidosPage() {
  const { orders } = useStore()
  const activeOrder = orders[0]
  const currentStep = activeOrder ? getStepIndex(activeOrder.status) : 0

  const steps = [
    { label: 'Pedido confirmado', time: activeOrder?.createdAt || 'Hoy', icon: Check },
    { label: 'En preparación', time: 'Horneando y armando tu pedido', icon: Clock },
    { label: 'En camino', time: `Cobertura ${BUSINESS_INFO.coverageZone}`, icon: Bike },
    { label: 'Pedido entregado', time: '¡Buen provecho!', icon: PackageCheck },
  ]

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6 sm:py-14">
      <section className="bg-card-editorial grid gap-8 rounded-[2rem] p-7 shadow-xl sm:p-11 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        {/* Columna izquierda */}
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-primary)]">Mis pedidos</p>
          <h1 className="mt-2 text-4xl font-extrabold sm:text-5xl">Mis Pedidos</h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Aquí puedes ver el estado actual de tus pedidos y su seguimiento en tiempo real.
          </p>

          {activeOrder ? (
            <div className="mt-6 flex items-center gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)]/90 p-4 shadow-sm">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-primary)]/12 text-[var(--accent-primary)]">
                <ShoppingBag className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold">
                  {activeOrder.id} · {activeOrder.status}
                </p>
                <p className="truncate text-xs text-[var(--text-secondary)]">{activeOrder.itemsSummary}</p>
                <p className="mt-0.5 text-xs font-extrabold text-[var(--accent-primary)]" style={{ fontFamily: 'var(--font-mono)' }}>
                  ${activeOrder.total.toLocaleString('es-CO')}
                </p>
              </div>
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-dashed border-[var(--border-subtle)] p-5 text-sm text-[var(--text-secondary)]">
              Aún no has enviado pedidos desde este dispositivo.
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/menu"
              className="btn-bagatela-primary inline-flex h-11 items-center gap-2 rounded-full px-5 text-xs font-bold"
            >
              Hacer un nuevo pedido
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={BUSINESS_INFO.links.whatsappDirect}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)] px-5 text-xs font-bold transition hover:border-[#25D366]"
            >
              <MessageCircle className="h-4 w-4 text-[#25D366]" />
              Consultar por WhatsApp
            </a>
          </div>
        </div>

        {/* Columna derecha: Línea de tiempo de seguimiento */}
        <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)]/90 p-6 shadow-sm sm:p-7">
          <div className="space-y-5">
            {steps.map((step, idx) => {
              const Icon = step.icon
              const done = idx <= currentStep
              const isCurrent = idx === currentStep
              return (
                <div key={step.label} className="relative flex items-start gap-4">
                  {idx < steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className={`absolute left-[17px] top-9 h-7 w-0.5 ${
                        idx < currentStep ? 'bg-[var(--accent-primary)]' : 'bg-[var(--border-subtle)]'
                      }`}
                    />
                  )}
                  <span
                    className={`relative z-10 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-xs font-bold transition ${
                      done
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white shadow-sm'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="pt-0.5">
                    <p className={`text-sm font-bold ${isCurrent ? 'text-[var(--accent-primary)]' : ''}`}>{step.label}</p>
                    <p className="text-xs text-[var(--text-secondary)]">{step.time}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Historial reciente */}
      {orders.length > 1 && (
        <section className="bg-card-editorial rounded-3xl p-6">
          <h2 className="text-lg font-bold">Historial reciente</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {orders.slice(0, 4).map((ord) => (
              <div
                key={ord.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)]/75 p-4"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold">
                    {ord.id} · {ord.customerName}
                  </p>
                  <p className="truncate text-xs text-[var(--text-secondary)]">{ord.itemsSummary}</p>
                </div>
                <div className="shrink-0 text-right">
                  <span className="inline-block rounded-full bg-[var(--tone-olive)]/15 px-2.5 py-0.5 text-[11px] font-bold text-[var(--tone-olive)]">
                    {ord.status}
                  </span>
                  <p className="mt-1 text-xs font-bold" style={{ fontFamily: 'var(--font-mono)' }}>
                    ${ord.total.toLocaleString('es-CO')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  )
}
