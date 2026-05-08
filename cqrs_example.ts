// Tipos e auxiliares mínimos
interface IOrderWriteRepository {
  save(order: Order): Promise<void>;
}

interface IEventBus {
  publish(event: any): Promise<void>;
}

class OrderCreatedEvent {
  constructor(public orderId: string) {}
}

interface OrderItem {
  productId: string;
  qty: number;
}

class Order {
  constructor(
    public id: string,
    public customerId: string,
    public items: OrderItem[],
    public total: number,
    public status: string,
    public created_at: string
  ) {}

  static create(customerId: string, items: OrderItem[]): Order {
    const id = `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
    const total = items.reduce((s, i) => s + i.qty, 0);
    const status = 'NEW';
    const created_at = new Date().toISOString();
    return new Order(id, customerId, items, total, status, created_at);
  }
}

interface OrderSummaryDTO {
  id: string;
  total: number;
  status: string;
  created_at: string;
}

interface ReadDatabaseConnection {
  query(sql: string, params?: any[]): Promise<OrderSummaryDTO[]>;
}

// ─── COMMAND SIDE ───────────────────────────────────────────

// Command: intenção de escrita
interface CreateOrderCommand {
  customerId: string;
  items: { productId: string; qty: number }[];
}

// Command Handler: processa a escrita
class CreateOrderCommandHandler {
  constructor(
    private orderRepo: IOrderWriteRepository,
    private eventBus: IEventBus
  ) {}

  async handle(cmd: CreateOrderCommand): Promise<void> {
    const order = Order.create(cmd.customerId, cmd.items);
    await this.orderRepo.save(order);
    await this.eventBus.publish(new OrderCreatedEvent(order.id));
  }
}

// ─── QUERY SIDE ─────────────────────────────────────────────

// Query: intenção de leitura
interface GetOrdersByCustomerQuery {
  customerId: string;
}

// Query Handler: modelo de leitura otimizado (pode ser uma view)
class GetOrdersByCustomerQueryHandler {
  constructor(private readDb: ReadDatabaseConnection) {}

  async handle(query: GetOrdersByCustomerQuery): Promise<OrderSummaryDTO[]> {
    return this.readDb.query(
      `SELECT o.id, o.total, o.status, o.created_at
       FROM orders_summary_view o
       WHERE o.customer_id = $1`,
      [query.customerId]
    );
  }
}

// ─── USO NO CONTROLADOR ──────────────────────────────────────
// POST /orders  → CreateOrderCommandHandler.handle(cmd)
// GET  /orders?customer=123 → GetOrdersByCustomerQueryHandler.handle(q)
