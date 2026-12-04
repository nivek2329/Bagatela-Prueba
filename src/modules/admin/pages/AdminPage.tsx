import {
  ClipboardList,
  Eye,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Package,
  Pencil,
  Plus,
  Search,
  ShieldAlert,
  Sparkles,
  Star,
  Store,
  Trash2,
  TrendingUp,
  X,
} from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@/modules/core/auth/AuthContext'
import { ProductDetailModal } from '@/modules/menu/components/ProductDetailModal'
import { useStore, type OrderStatus } from '@/modules/menu/context/StoreContext'
import { MENU_CATEGORIES, type MenuCategory, type MenuItem } from '@/modules/menu/data/menuItems'

type AdminTab = 'resumen' | 'productos' | 'pedidos' | 'categorias'
type ProductFilter = 'todos' | 'destacados' | 'promociones' | 'agotados'

const CATEGORIES = MENU_CATEGORIES

const GALLERY_IMAGES = [
  '/images/menu/clasico-masa-madre.png',
  '/images/menu/bowl-griego.png',
  '/images/menu/changua.png',
  '/images/menu/huevos-tortilla.png',
  '/images/menu/waffle-almojabana-griego.png',
  '/images/menu/waffle-pan-de-yuca.png',
  '/images/menu/waffle-de-platano.png',
  '/images/menu/waffle-masa-madre.png',
  '/images/menu/banana-waffle.png',
  '/images/menu/waffle-con-maple.png',
  '/images/menu/pastel-de-pollo.png',
  '/images/menu/pastel-espinaca-queso.png',
  '/images/menu/deditos.png',
  '/images/menu/corazones.png',
  '/images/menu/smoothies.png',
]

function ToggleSwitch({
  checked,
  onChange,
  label,
  tone = 'primary',
}: {
  checked: boolean
  onChange: () => void
  label: string
  tone?: 'primary' | 'warm' | 'olive'
}) {
  const activeBg =
    tone === 'warm'
      ? 'bg-[var(--accent-warm)]'
      : tone === 'olive'
        ? 'bg-[var(--tone-olive)]'
        : 'bg-[var(--accent-primary)]'

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      title={label}
      onClick={onChange}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border border-transparent transition-colors ${
        checked ? activeBg : 'bg-[var(--border-subtle)]'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${
          checked ? 'translate-x-5' : 'translate-x-1'
        }`}
      />
    </button>
  )
}

export default function AdminPage() {
  const { isAdmin, logout } = useAuth()
  const {
    products,
    orders,
    addProduct,
    updateProduct,
    toggleProductAvailability,
    deleteProduct,
    updateOrderStatus,
  } = useStore()
  const navigate = useNavigate()

  const [tab, setTab] = useState<AdminTab>('productos')
  const [search, setSearch] = useState('')
  const [productFilter, setProductFilter] = useState<ProductFilter>('todos')
  const [previewProduct, setPreviewProduct] = useState<MenuItem | null>(null)

  // Modal Crear / Editar producto
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [category, setCategory] = useState<MenuCategory>(MENU_CATEGORIES[0])
  const [price, setPrice] = useState('16000')
  const [promoPrice, setPromoPrice] = useState('')
  const [description, setDescription] = useState('')
  const [image, setImage] = useState(GALLERY_IMAGES[0])
  const [tag, setTag] = useState('')
  const [featured, setFeatured] = useState(false)
  const [isPromo, setIsPromo] = useState(false)
  const [available, setAvailable] = useState(true)

  if (!isAdmin) {
    return (
      <main className="mx-auto max-w-lg px-4 py-16 text-center sm:px-6">
        <div className="bg-card-editorial rounded-3xl p-8 shadow-xl">
          <ShieldAlert className="mx-auto h-10 w-10 text-[var(--accent-primary)]" />
          <h1 className="mt-4 text-2xl font-extrabold">Acceso exclusivo para Administrador</h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Inicia sesión con rol de Administrador para crear, editar o destacar productos de La Bagatela Café.
          </p>
          <Link
            to="/ingresar"
            className="mt-6 inline-flex h-11 items-center rounded-full bg-[var(--accent-primary)] px-6 text-sm font-bold text-white"
          >
            Ir a Iniciar sesión
          </Link>
        </div>
      </main>
    )
  }

  const activeCount = products.filter((p) => p.available).length
  const featuredCount = products.filter((p) => p.featured).length
  const promoCount = products.filter((p) => p.isPromo).length
  const pendingOrders = orders.filter((o) => o.status !== 'Entregado').length
  const totalSales = orders.reduce((acc, o) => acc + o.total, 0)

  const filteredProducts = products.filter((p) => {
    const matchText = p.name.toLowerCase().includes(search.trim().toLowerCase())
    if (!matchText) return false
    if (productFilter === 'destacados') return Boolean(p.featured)
    if (productFilter === 'promociones') return Boolean(p.isPromo)
    if (productFilter === 'agotados') return !p.available
    return true
  })

  const openCreateModal = () => {
    setEditingId(null)
    setName('')
    setCategory(MENU_CATEGORIES[0])
    setPrice('16000')
    setPromoPrice('')
    setDescription('')
    setImage(GALLERY_IMAGES[0])
    setTag('')
    setFeatured(false)
    setIsPromo(false)
    setAvailable(true)
    setModalOpen(true)
  }

  const openEditModal = (item: MenuItem) => {
    setEditingId(item.id)
    setName(item.name)
    setCategory(item.category)
    setPrice(String(item.price))
    setPromoPrice(item.promoPrice ? String(item.promoPrice) : '')
    setDescription(item.description)
    setImage(item.image)
    setTag(item.tag || '')
    setFeatured(Boolean(item.featured))
    setIsPromo(Boolean(item.isPromo))
    setAvailable(item.available)
    setModalOpen(true)
  }

  const handleSaveProduct = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return

    const parsedPrice = Number(price) || 0
    const parsedPromo = promoPrice.trim() ? Number(promoPrice) : undefined

    if (editingId) {
      updateProduct(editingId, {
        name: name.trim(),
        category,
        price: parsedPrice,
        promoPrice: parsedPromo,
        isPromo,
        featured,
        description: description.trim(),
        image,
        imageAlt: name.trim(),
        tag: tag.trim() || undefined,
        available,
      })
    } else {
      addProduct({
        name,
        category,
        price: parsedPrice,
        promoPrice: parsedPromo,
        isPromo,
        featured,
        description: description || 'Preparación artesanal hecha al momento.',
        image,
        tag,
        available,
      })
    }

    setModalOpen(false)
    setTab('productos')
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="grid gap-6 lg:grid-cols-[225px_1fr]">
        {/* Sidebar Administración */}
        <aside className="bg-card-editorial flex flex-col justify-between rounded-3xl p-5">
          <div>
            <p className="px-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              Administración
            </p>
            <nav className="mt-4 space-y-1.5" aria-label="Secciones de administración">
              {[
                { id: 'resumen', label: 'Resumen', icon: LayoutDashboard },
                { id: 'productos', label: 'Productos', icon: Package },
                { id: 'pedidos', label: 'Pedidos', icon: ClipboardList },
                { id: 'categorias', label: 'Categorías', icon: FolderKanban },
              ].map((item) => {
                const Icon = item.icon
                const active = tab === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id as AdminTab)}
                    className={`flex h-11 w-full items-center gap-3 rounded-xl px-3.5 text-sm font-bold transition ${
                      active
                        ? 'bg-[var(--accent-primary)] text-white'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-strong)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </button>
                )
              })}
            </nav>
          </div>

          <div className="mt-6 space-y-2 border-t border-[var(--border-subtle)] pt-4">
            <Link
              to="/menu"
              className="flex h-10 items-center gap-2.5 rounded-xl px-3 text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
            >
              <Store className="h-4 w-4" />
              Ver tienda / carta
            </Link>
            <button
              type="button"
              onClick={() => {
                logout()
                navigate('/')
              }}
              className="flex h-10 w-full items-center gap-2.5 rounded-xl px-3 text-left text-xs font-bold text-red-500 hover:bg-red-500/10"
            >
              <LogOut className="h-4 w-4" />
              Cerrar sesión
            </button>
          </div>
        </aside>

        {/* Contenido principal */}
        <section className="space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-primary)]">Panel</p>
              <h1 className="text-3xl font-extrabold">
                {tab === 'resumen' && 'Resumen del negocio'}
                {tab === 'productos' && 'Gestión de productos'}
                {tab === 'pedidos' && 'Pedidos recibidos'}
                {tab === 'categorias' && 'Categorías de la carta'}
              </h1>
            </div>

            <button
              type="button"
              onClick={openCreateModal}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[var(--accent-primary)] px-5 text-xs font-bold text-white transition hover:bg-[var(--accent-primary-hover)]"
            >
              <Plus className="h-4 w-4" />
              Nuevo producto
            </button>
          </div>

          {tab === 'resumen' && (
            <>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="bg-card-editorial rounded-2xl p-5">
                  <p className="text-xs font-semibold text-[var(--text-secondary)]">Ventas registradas</p>
                  <p className="mt-2 text-2xl font-extrabold text-[var(--accent-primary)]" style={{ fontFamily: 'var(--font-mono)' }}>
                    ${totalSales.toLocaleString('es-CO')}
                  </p>
                </div>
                <div className="bg-card-editorial rounded-2xl p-5">
                  <p className="text-xs font-semibold text-[var(--text-secondary)]">Pedidos pendientes</p>
                  <p className="mt-2 text-2xl font-extrabold" style={{ fontFamily: 'var(--font-mono)' }}>
                    {pendingOrders}
                  </p>
                </div>
                <div className="bg-card-editorial rounded-2xl p-5">
                  <p className="text-xs font-semibold text-[var(--text-secondary)]">Destacados / Promos</p>
                  <p className="mt-2 text-2xl font-extrabold" style={{ fontFamily: 'var(--font-mono)' }}>
                    {featuredCount} / {promoCount}
                  </p>
                </div>
                <div className="bg-card-editorial rounded-2xl p-5">
                  <p className="text-xs font-semibold text-[var(--text-secondary)]">Productos activos</p>
                  <p className="mt-2 text-2xl font-extrabold text-[var(--tone-olive)]" style={{ fontFamily: 'var(--font-mono)' }}>
                    {activeCount} / {products.length}
                  </p>
                </div>
              </div>

              <div className="grid gap-5 lg:grid-cols-2">
                <div className="bg-card-editorial rounded-2xl p-6">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-[var(--accent-primary)]" />
                    <h2 className="text-lg font-bold">Destacados en portada</h2>
                  </div>
                  <div className="mt-4 space-y-3">
                    {products
                      .filter((p) => p.featured)
                      .slice(0, 4)
                      .map((item, idx) => (
                        <div key={item.id} className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] p-3">
                          <div className="flex items-center gap-3">
                            <span className="text-xs font-bold text-[var(--text-secondary)]">#{idx + 1}</span>
                            <img src={item.image} alt="" className="h-10 w-10 rounded-lg object-cover" />
                            <div>
                              <p className="text-sm font-bold">{item.name}</p>
                              <p className="text-xs text-[var(--text-secondary)]">{item.category}</p>
                            </div>
                          </div>
                          <span className="text-sm font-bold text-[var(--accent-primary)]" style={{ fontFamily: 'var(--font-mono)' }}>
                            ${(item.isPromo && item.promoPrice ? item.promoPrice : item.price).toLocaleString('es-CO')}
                          </span>
                        </div>
                      ))}
                  </div>
                </div>

                <div className="bg-card-editorial rounded-2xl p-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold">Últimos pedidos</h2>
                    <button
                      type="button"
                      onClick={() => setTab('pedidos')}
                      className="text-xs font-bold text-[var(--accent-primary)] hover:underline"
                    >
                      Ver todos
                    </button>
                  </div>
                  <div className="mt-4 space-y-3">
                    {orders.slice(0, 4).map((ord) => (
                      <div key={ord.id} className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] p-3">
                        <div>
                          <p className="text-sm font-bold">
                            {ord.id} · {ord.customerName}
                          </p>
                          <p className="text-xs text-[var(--text-secondary)]">{ord.itemsSummary}</p>
                        </div>
                        <div className="text-right">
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
                </div>
              </div>
            </>
          )}

          {tab === 'productos' && (
            <div className="bg-card-editorial rounded-3xl p-5 sm:p-6">
              {/* Buscador y filtros */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <label className="relative block w-full sm:max-w-xs">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Buscar producto..."
                    className="h-10 w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)] pl-10 pr-4 text-sm outline-none focus:border-[var(--accent-primary)]"
                  />
                </label>

                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'todos', label: `Todos (${products.length})` },
                    { id: 'destacados', label: `Destacados (${featuredCount})` },
                    { id: 'promociones', label: `Promociones (${promoCount})` },
                    { id: 'agotados', label: `Agotados (${products.length - activeCount})` },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setProductFilter(f.id as ProductFilter)}
                      className={`h-9 rounded-full px-3 text-xs font-bold transition ${
                        productFilter === f.id
                          ? 'bg-[var(--accent-primary)] text-white'
                          : 'border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Encabezado de columnas en desktop */}
              <div className="mt-5 hidden grid-cols-[1.6fr_0.9fr_0.8fr_0.55fr_0.55fr_0.55fr_0.85fr] items-center gap-3 border-b border-[var(--border-subtle)] px-3 pb-2.5 text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)] lg:grid">
                <span>Producto</span>
                <span>Categoría</span>
                <span>Precio</span>
                <span className="text-center">Activo</span>
                <span className="text-center">Destacado</span>
                <span className="text-center">Promo</span>
                <span className="text-right">Acciones</span>
              </div>

              <div className="mt-3 space-y-2.5">
                {filteredProducts.map((item) => (
                  <div
                    key={item.id}
                    className="grid items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)]/70 p-3.5 transition hover:border-[var(--accent-primary)]/45 lg:grid-cols-[1.6fr_0.9fr_0.8fr_0.55fr_0.55fr_0.55fr_0.85fr]"
                  >
                    {/* Producto */}
                    <div className="flex items-center gap-3 min-w-0">
                      <img src={item.image} alt="" className="h-12 w-12 shrink-0 rounded-xl border border-[var(--border-subtle)] object-cover" />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <p className="truncate text-sm font-bold">{item.name}</p>
                          {item.featured && (
                            <span className="inline-flex items-center gap-0.5 rounded-full bg-[var(--accent-warm)]/20 px-2 py-0.5 text-[10px] font-bold text-[var(--accent-primary)]">
                              <Star className="h-2.5 w-2.5 fill-current" />
                              Destacado
                            </span>
                          )}
                          {item.isPromo && (
                            <span className="inline-flex items-center gap-0.5 rounded-full bg-[var(--accent-primary)]/15 px-2 py-0.5 text-[10px] font-bold text-[var(--accent-primary)]">
                              <Sparkles className="h-2.5 w-2.5" />
                              Promo
                            </span>
                          )}
                        </div>
                        <p className="truncate text-xs text-[var(--text-secondary)]">{item.description}</p>
                      </div>
                    </div>

                    {/* Categoría */}
                    <div className="text-xs font-semibold text-[var(--text-secondary)]">
                      <span className="lg:hidden font-bold uppercase text-[10px] block">Categoría</span>
                      {item.category}
                    </div>

                    {/* Precio editable + formato */}
                    <div>
                      <input
                        type="number"
                        aria-label={`Precio de ${item.name}`}
                        value={item.price}
                        onChange={(e) => updateProduct(item.id, { price: Number(e.target.value) || 0 })}
                        className="h-9 w-28 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs font-bold outline-none focus:border-[var(--accent-primary)]"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      />
                      <p className="mt-1 text-[11px] text-[var(--text-secondary)]" style={{ fontFamily: 'var(--font-mono)' }}>
                        ${item.price.toLocaleString('es-CO')}
                        {item.isPromo && item.promoPrice ? ` → $${item.promoPrice.toLocaleString('es-CO')}` : ''}
                      </p>
                    </div>

                    {/* Switches: Activo, Destacado, Promoción */}
                    <div className="flex items-center justify-between gap-3 lg:contents">
                      <div className="flex flex-col items-center gap-1">
                        <span className="text-[10px] font-bold text-[var(--text-secondary)] lg:hidden">Activo</span>
                        <ToggleSwitch
                          checked={item.available}
                          onChange={() => toggleProductAvailability(item.id)}
                          label={`Disponibilidad de ${item.name}`}
                          tone="olive"
                        />
                      </div>

                      <div className="flex flex-col items-center gap-1">
                        <span className="text-[10px] font-bold text-[var(--text-secondary)] lg:hidden">Destacado</span>
                        <ToggleSwitch
                          checked={Boolean(item.featured)}
                          onChange={() => updateProduct(item.id, { featured: !item.featured })}
                          label={`Destacar ${item.name}`}
                          tone="warm"
                        />
                      </div>

                      <div className="flex flex-col items-center gap-1">
                        <span className="text-[10px] font-bold text-[var(--text-secondary)] lg:hidden">Promo</span>
                        <ToggleSwitch
                          checked={Boolean(item.isPromo)}
                          onChange={() => updateProduct(item.id, { isPromo: !item.isPromo })}
                          label={`Promoción para ${item.name}`}
                          tone="primary"
                        />
                      </div>
                    </div>

                    {/* Botones circulares: Ver, Editar, Eliminar */}
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setPreviewProduct(item)}
                        aria-label={`Ver ${item.name}`}
                        title="Vista previa"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--accent-primary)] transition hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-white"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditModal(item)}
                        aria-label={`Editar ${item.name}`}
                        title="Editar producto"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--accent-primary)] transition hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-white"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteProduct(item.id)}
                        aria-label={`Eliminar ${item.name}`}
                        title="Eliminar producto"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition hover:border-red-500 hover:bg-red-500 hover:text-white"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'pedidos' && (
            <div className="bg-card-editorial space-y-3 rounded-2xl p-6">
              {orders.map((ord) => (
                <div
                  key={ord.id}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-bold">
                      {ord.id} · {ord.customerName}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {ord.createdAt} — {ord.itemsSummary}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-[var(--accent-primary)]" style={{ fontFamily: 'var(--font-mono)' }}>
                      ${ord.total.toLocaleString('es-CO')}
                    </span>
                    <select
                      aria-label={`Estado de ${ord.id}`}
                      value={ord.status}
                      onChange={(e) => updateOrderStatus(ord.id, e.target.value as OrderStatus)}
                      className="h-9 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-xs font-bold"
                    >
                      <option value="Pendiente">Pendiente</option>
                      <option value="En preparación">En preparación</option>
                      <option value="Entregado">Entregado</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'categorias' && (
            <div className="grid gap-4 sm:grid-cols-2">
              {CATEGORIES.map((cat) => {
                const count = products.filter((p) => p.category === cat).length
                return (
                  <div key={cat} className="bg-card-editorial rounded-2xl p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">Categoría</p>
                    <h2 className="mt-1 text-xl font-bold">{cat}</h2>
                    <p className="mt-2 text-sm text-[var(--accent-primary)]" style={{ fontFamily: 'var(--font-mono)' }}>
                      {count} productos registrados
                    </p>
                  </div>
                )
              })}
            </div>
          )}
        </section>
      </div>

      {/* Modal Crear / Editar Producto */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={editingId ? 'Editar producto' : 'Nuevo producto'}
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-card-editorial max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
              <h2 className="text-xl font-extrabold">{editingId ? 'Editar producto' : 'Agregar nuevo producto'}</h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Cerrar"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="mt-5 space-y-4">
              <label className="block">
                <span className="text-xs font-bold uppercase text-[var(--text-secondary)]">Nombre del plato</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej. Capuchino de vainilla"
                  className="mt-1 h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-sm"
                />
              </label>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-bold uppercase text-[var(--text-secondary)]">Categoría</span>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as MenuCategory)}
                    className="mt-1 h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-sm"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="text-xs font-bold uppercase text-[var(--text-secondary)]">Precio normal (COP)</span>
                  <input
                    type="number"
                    required
                    min={1000}
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="mt-1 h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-sm"
                  />
                </label>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-bold uppercase text-[var(--text-secondary)]">
                    Precio promoción (opcional)
                  </span>
                  <input
                    type="number"
                    min={1000}
                    value={promoPrice}
                    onChange={(e) => setPromoPrice(e.target.value)}
                    placeholder="Ej. 10900"
                    className="mt-1 h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-sm"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-bold uppercase text-[var(--text-secondary)]">Etiqueta (opcional)</span>
                  <input
                    type="text"
                    value={tag}
                    onChange={(e) => setTag(e.target.value)}
                    placeholder="Ej. Nuevo / Favorito"
                    className="mt-1 h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-sm"
                  />
                </label>
              </div>

              <label className="block">
                <span className="text-xs font-bold uppercase text-[var(--text-secondary)]">Descripción</span>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Ingredientes principales y preparación..."
                  className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm"
                />
              </label>

              <label className="block">
                <span className="text-xs font-bold uppercase text-[var(--text-secondary)]">Foto del catálogo</span>
                <select
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="mt-1 h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-sm"
                >
                  {GALLERY_IMAGES.map((img) => (
                    <option key={img} value={img}>
                      {img.replace('/images/menu/', '')}
                    </option>
                  ))}
                </select>
              </label>

              {/* Opciones Destacado, Promoción, Disponible */}
              <div className="grid grid-cols-3 gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)]/70 p-3 text-xs font-bold">
                <div className="flex flex-col items-center gap-1.5">
                  <span>Disponible</span>
                  <ToggleSwitch checked={available} onChange={() => setAvailable((v) => !v)} label="Disponible" tone="olive" />
                </div>
                <div className="flex flex-col items-center gap-1.5">
                  <span>Destacado</span>
                  <ToggleSwitch checked={featured} onChange={() => setFeatured((v) => !v)} label="Destacado" tone="warm" />
                </div>
                <div className="flex flex-col items-center gap-1.5">
                  <span>Promoción</span>
                  <ToggleSwitch checked={isPromo} onChange={() => setIsPromo((v) => !v)} label="Promoción" tone="primary" />
                </div>
              </div>

              <button
                type="submit"
                className="h-12 w-full rounded-full bg-[var(--accent-primary)] text-sm font-bold text-white transition hover:bg-[var(--accent-primary-hover)]"
              >
                {editingId ? 'Guardar cambios' : 'Guardar producto en la carta'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Vista previa de producto */}
      <ProductDetailModal product={previewProduct} onClose={() => setPreviewProduct(null)} />
    </main>
  )
}
