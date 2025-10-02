import pool from '../database.js';

export type Order = {
  id?: number;
  user_id: number;
  status: 'active' | 'complete';
  created_at?: string;
};

export type OrderProduct = {
  id?: number;
  order_id: number;
  product_id: number;
  quantity: number;
};

export class OrderModel {
  async create(o: Order) {
    const { rows } = await pool.query(
      `INSERT INTO orders (user_id, status)
       VALUES ($1, $2)
       RETURNING id, user_id, status, created_at`,
      [o.user_id, o.status]
    );
    return rows[0];
  }

  async addProduct(op: OrderProduct) {
    const { rows } = await pool.query(
      `INSERT INTO order_products (order_id, product_id, quantity)
       VALUES ($1, $2, $3)
       RETURNING id, order_id, product_id, quantity`,
      [op.order_id, op.product_id, op.quantity]
    );
    return rows[0];
  }

  async currentByUser(userId: number): Promise<
    | {
        id: number;
        user_id: number;
        status: 'active' | 'complete';
        items: { product_id: number; quantity: number }[];
      }
    | null
  > {

    const oRes = await pool.query(
      `SELECT id, user_id, status
       FROM orders
       WHERE user_id = $1 AND status = 'active'
       ORDER BY created_at DESC, id DESC
       LIMIT 1`,
      [userId]
    );
    const order = oRes.rows[0];
    if (!order) return null;

    const itemsRes = await pool.query(
      `SELECT product_id, quantity
       FROM order_products
       WHERE order_id = $1
       ORDER BY id`,
      [order.id]
    );

    return {
      id: order.id,
      user_id: order.user_id,
      status: order.status,
      items: itemsRes.rows,
    };
  }
}