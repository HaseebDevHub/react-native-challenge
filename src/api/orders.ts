export type OrderInput = {
  customerName: string;
  item: string;
};

export type Order = OrderInput & {
  id: string;
};

export type CreateOrder = (input: OrderInput) => Promise<Order>;
