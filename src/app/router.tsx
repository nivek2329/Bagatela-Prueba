import { createBrowserRouter, Outlet } from 'react-router-dom'
import AdminPage from '@/modules/admin/pages/AdminPage'
import LoginPage from '@/modules/auth/pages/LoginPage'
import { Footer } from '@/modules/core/components/Footer'
import { Navbar } from '@/modules/core/components/Navbar'
import LandingPage from '@/modules/landing/pages/LandingPage'
import MenuPage from '@/modules/menu/pages/MenuPage'
import NosotrosPage from '@/modules/nosotros/pages/NosotrosPage'
import PedidosPage from '@/modules/pedidos/pages/PedidosPage'
import ReservasPage from '@/modules/reservas/pages/ReservasPage'

function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: '/', element: <LandingPage /> },
      { path: '/menu', element: <MenuPage /> },
      { path: '/pedidos', element: <PedidosPage /> },
      { path: '/reservas', element: <ReservasPage /> },
      { path: '/nosotros', element: <NosotrosPage /> },
      { path: '/ingresar', element: <LoginPage /> },
      { path: '/admin', element: <AdminPage /> },
    ],
  },
])
