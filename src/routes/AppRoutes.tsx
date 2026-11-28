import { Navigate, Route, Routes } from 'react-router-dom'
import AdminLayout from '../layouts/AdminLayout'
import CustomerLayout from '../layouts/CustomerLayout'
import AdminDashboard from '../pages/AdminDashboard'
import Cart from '../pages/Cart'
import Checkout from '../pages/Checkout'
import Home from '../pages/Home'
import Login from '../pages/Login'
import Orders from '../pages/Orders'
import ProductDetail from '../pages/ProductDetail'
import Register from '../pages/Register'

// TODO: crear src/routes/ProtectedRoute.tsx (requiere sesión) e importarlo aquí.
// TODO: crear src/routes/AdminRoute.tsx (requiere rol admin) e importarlo aquí.

export function AppRoutes() {
  return (
    <Routes>
      {/* Catálogo público (layout de cliente) */}
      <Route element={<CustomerLayout />}>
        <Route index element={<Home />} />
        <Route path="products/:id" element={<ProductDetail />} />

        {/*
          TODO: rutas que requieren sesión, envolver con <ProtectedRoute />:
          <Route element={<ProtectedRoute />}>
            <Route path="cart" element={<Cart />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="orders" element={<Orders />} />
          </Route>
        */}
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="orders" element={<Orders />} />
      </Route>

      {/* Autenticación */}
      <Route path="login" element={<Login />} />
      <Route path="register" element={<Register />} />

      {/*
        TODO: rutas de administración, envolver con <AdminRoute />:
        <Route element={<AdminRoute />}>
          <Route path="admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
          </Route>
        </Route>
      */}
      <Route path="admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
      </Route>

      {/* Cualquier ruta desconocida vuelve al inicio */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
