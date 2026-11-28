import type { Order, OrderItem, OrderStatus } from '../../../types/domain'

export interface CreateOrderInput {
  userId: string
  items: OrderItem[]
  total: number
}

export interface OrderService {
  listByUser(userId: string): Promise<Order[]>
  listAll(): Promise<Order[]>
  getById(id: string): Promise<Order | null>
  create(input: CreateOrderInput): Promise<Order>
  updateStatus(id: string, status: OrderStatus): Promise<Order>
}
