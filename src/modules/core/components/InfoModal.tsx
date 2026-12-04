import { Bike, Clock, ExternalLink, Info, MapPin, MessageCircle, X } from 'lucide-react'
import { BUSINESS_INFO } from '../config/businessInfo'

interface InfoModalProps {
  open: boolean
  onClose: () => void
}

export function InfoModal({ open, onClose }: InfoModalProps) {
  if (!open) return null

  const todayIndex = new Date().getDay()
  const todaySchedule = BUSINESS_INFO.schedule.find((d) => d.dayIndex === todayIndex)
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS_INFO.address)}`

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-card-editorial relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabecera limpia con logo y estado de hoy */}
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
          <div className="flex items-center gap-3.5">
            <img
              src="/images/logo-bagatela.png"
              alt="Logo La Bagatela Café"
              className="h-12 w-12 rounded-2xl border border-[var(--border-subtle)] object-cover"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 id="info-modal-title" className="text-xl font-extrabold sm:text-2xl">
                  {BUSINESS_INFO.name}
                </h2>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    todaySchedule?.closed
                      ? 'bg-red-500/15 text-red-500'
                      : 'bg-[var(--tone-olive)]/15 text-[var(--tone-olive)]'
                  }`}
                >
                  {todaySchedule?.closed ? 'Cerrado hoy' : `Abierto hoy · ${todaySchedule?.hours}`}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                Panadería artesanal, waffles y desayunos · {BUSINESS_INFO.city}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar información"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)] text-[var(--text-secondary)] transition hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Contenido estructurado en 2 columnas */}
        <div className="mt-5 grid gap-5 md:grid-cols-[1.05fr_0.95fr]">
          {/* Columna izquierda: Ubicación, Cobertura y Canales */}
          <div className="space-y-4">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)]/80 p-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                Ubicación
              </p>
              <p className="mt-2 flex items-start gap-2.5 text-sm font-semibold leading-snug">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                <span>{BUSINESS_INFO.address}</span>
              </p>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-[var(--accent-primary)] hover:underline"
              >
                Ver en Google Maps
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)]/80 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-bold">
                  <Bike className="h-4 w-4 text-[var(--accent-primary)]" />
                  A domicilio
                </span>
                <span className="rounded-full bg-[var(--accent-primary)]/10 px-2.5 py-0.5 text-[11px] font-bold text-[var(--accent-primary)]">
                  Zona {BUSINESS_INFO.coverageZone}
                </span>
              </div>
              <p className="mt-2.5 flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-warm)]" />
                <span>{BUSINESS_INFO.coverageNote}</span>
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)]/80 p-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                Canales oficiales
              </p>
              <div className="mt-3 flex flex-col gap-2">
                <a
                  href={BUSINESS_INFO.links.whatsappDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 text-xs font-bold text-white transition hover:brightness-95"
                >
                  <MessageCircle className="h-4 w-4" />
                  Pedir por WhatsApp ({BUSINESS_INFO.phoneDisplay})
                </a>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={BUSINESS_INFO.links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-xs font-bold transition hover:border-[var(--accent-primary)]"
                  >
                    Instagram
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={BUSINESS_INFO.links.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-xs font-bold transition hover:border-[var(--accent-primary)]"
                  >
                    TikTok
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Columna derecha: Horarios de atención */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)]/80 p-4">
            <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] pb-3">
              <Clock className="h-4 w-4 text-[var(--accent-primary)]" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]">
                Horarios de atención
              </h3>
            </div>

            <div className="mt-3 space-y-1.5">
              {BUSINESS_INFO.schedule.map((day) => {
                const isToday = day.dayIndex === todayIndex
                return (
                  <div
                    key={day.label}
                    className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs sm:text-sm ${
                      isToday
                        ? 'border border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/12 font-bold text-[var(--accent-primary)]'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      {day.label}
                      {isToday && (
                        <span className="rounded-full bg-[var(--accent-primary)] px-1.5 py-0.5 text-[9px] font-extrabold uppercase text-white">
                          Hoy
                        </span>
                      )}
                    </span>
                    <span
                      className={day.closed ? 'font-semibold text-red-500' : ''}
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {day.hours}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
