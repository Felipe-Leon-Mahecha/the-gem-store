import { Route, Routes } from 'react-router-dom'
import AdminLayout from '../layouts/AdminLayout'
import CustomerLayout from '../layouts/CustomerLayout'
import AdminDashboard from '../pages/AdminDashboard'
import AdminOrderDetail from '../pages/AdminOrderDetail'
import AdminOrders from '../pages/AdminOrders'
import AdminProducts from '../pages/AdminProducts'
import AdminStorefront from '../pages/AdminStorefront'
import Cart from '../pages/Cart'
import Checkout from '../pages/Checkout'
import Elite from '../pages/Elite'
import Home from '../pages/Home'
import Login from '../pages/Login'
import NotFound from '../pages/NotFound'
import OrderDetail from '../pages/OrderDetail'
import Orders from '../pages/Orders'
import Premium from '../pages/Premium'
import ProductDetail from '../pages/ProductDetail'
import Profile from '../pages/Profile'
import Register from '../pages/Register'
import { AdminRoute } from './AdminRoute'
import { ProtectedRoute } from './ProtectedRoute'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<CustomerLayout />}>
        <Route index element={<Home />} />
        <Route path="product/:id" element={<ProductDetail />} />
        <Route path="cart" element={<Cart />} />
        <Route path="elite" element={<Elite />} />
        <Route path="premium" element={<Premium />} />

        {/* Rutas que exigen sesión */}
        <Route element={<ProtectedRoute />}>
          <Route path="checkout" element={<Checkout />} />
          <Route path="orders" element={<Orders />} />
          <Route path="orders/:id" element={<OrderDetail />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Route>

      {/* Autenticación (sin layout de tienda) */}
      <Route path="login" element={<Login />} />
      <Route path="register" element={<Register />} />

      {/* Panel admin: sesión + rol admin */}
      <Route element={<AdminRoute />}>
        <Route path="admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="storefront" element={<AdminStorefront />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="orders/:id" element={<AdminOrderDetail />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
