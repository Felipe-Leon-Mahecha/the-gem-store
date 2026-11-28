import type {
  CreateOrderInput,
  OrderService,
} from '../features/orders/services/orderService'
import { calcCrystals } from '../features/orders/utils/crystals'
import type { Order, OrderStatus } from '../types/domain'
import { mockDelay, readOrders, saveOrders } from './db'
import type { StoredOrder } from './seed'

function toOrder(stored: StoredOrder): Order {
  return { ...stored, createdAt: new Date(stored.createdAt) }
}

function toStored(order: Order): StoredOrder {
  return { ...order, createdAt: order.createdAt.toISOString() }
}

function nextOrderId(orders: StoredOrder[]): string {
  const highest = orders.reduce((max, order) => {
    const numeric = Number(order.id.replace(/\D/g, ''))
    return Number.isFinite(numeric) ? Math.max(max, numeric) : max
  }, 1041)
  return `#${highest + 1}`
}

export const mockOrderService: OrderService = {
  async listByUser(userId: string): Promise<Order[]> {
    await mockDelay()
    return readOrders()
      .filter((order) => order.userId === userId)
      .map(toOrder)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
  },

  async listAll(): Promise<Order[]> {
    await mockDelay()
    return readOrders()
      .map(toOrder)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
  },

  async getById(id: string): Promise<Order | null> {
    await mockDelay()
    const found = readOrders().find((order) => order.id === id)
    return found ? toOrder(found) : null
  },

  async create({ userId, items, total }: CreateOrderInput): Promise<Order> {
    await mockDelay()
    const storedOrders = readOrders()

    const order: Order = {
      id: nextOrderId(storedOrders),
      userId,
      items,
      total,
      status: 'pending',
      createdAt: new Date(),
      crystalsEarned: calcCrystals(total),
    }

    saveOrders([toStored(order), ...storedOrders])
    return order
  },

  async updateStatus(id: string, status: OrderStatus): Promise<Order> {
    await mockDelay()
    const orders = readOrders()
    const current = orders.find((order) => order.id === id)

    if (!current) throw new Error('La orden ya no existe.')

    const updated: StoredOrder = { ...current, status }
    saveOrders(orders.map((order) => (order.id === id ? updated : order)))
    return toOrder(updated)
  },
}
