import { ExternalLink, MapPin, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BUSINESS_INFO } from '../config/businessInfo'

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3 sm:px-6">
        <div>
          <div className="flex items-center gap-3">
            <img
              src="/images/logo-bagatela.png"
              alt="Logo La Bagatela Café"
              className="h-11 w-11 rounded-xl border border-[var(--border-subtle)] object-cover"
            />
            <p className="text-xl font-extrabold" style={{ fontFamily: 'var(--font-display)' }}>
              {BUSINESS_INFO.name}
            </p>
          </div>
          <p className="mt-2 flex items-start gap-2 text-sm text-[var(--text-secondary)]">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
            <span>{BUSINESS_INFO.address}</span>
          </p>
          <p className="mt-2 text-xs text-[var(--text-secondary)]">
            Cobertura: {BUSINESS_INFO.coverageZone} · Mié a Lun 9:00 AM – 8:00 PM (Martes cerrado)
          </p>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--text-secondary)]">Explora</p>
          <div className="mt-3 flex flex-col gap-2 text-sm font-medium text-[var(--text-secondary)]">
            <Link to="/menu" className="hover:text-[var(--accent-primary)]">Carta y pedidos</Link>
            <Link to="/reservas" className="hover:text-[var(--accent-primary)]">Reservas</Link>
            <Link to="/nosotros" className="hover:text-[var(--accent-primary)]">Nuestra cocina</Link>
            <Link to="/ingresar" className="hover:text-[var(--accent-primary)]">Acceso Usuario / Admin</Link>
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--text-secondary)]">Síguenos y pide</p>
          <div className="mt-3 flex flex-col gap-2.5">
            <a
              href={BUSINESS_INFO.links.whatsappDirect}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 text-xs font-bold text-white transition hover:brightness-95"
            >
              <MessageCircle className="h-4 w-4" />
              Pedir por WhatsApp
            </a>
            <div className="grid grid-cols-2 gap-2">
              <a
                href={BUSINESS_INFO.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)] px-3 text-xs font-bold transition hover:border-[var(--accent-primary)]"
              >
                Instagram
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={BUSINESS_INFO.links.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)] px-3 text-xs font-bold transition hover:border-[var(--accent-primary)]"
              >
                TikTok
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
