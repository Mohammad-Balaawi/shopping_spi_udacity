import pool from '../database.js';

export type Product = {
  id?: number;
  name: string;
  price: number;
  category?: string | null;
};

export class ProductModel {
  async index(): Promise<Product[]> {
    const { rows } = await pool.query(
      'SELECT id, name, price, category FROM products ORDER BY id'
    );
    return rows;
  }

  async show(id: number): Promise<Product | null> {
    const { rows } = await pool.query(
      'SELECT id, name, price, category FROM products WHERE id = $1',
      [id]
    );
    return rows[0] || null;
  }

  async create(p: Product): Promise<Product> {
    const { rows } = await pool.query(
      `INSERT INTO products (name, price, category)
       VALUES ($1, $2, $3)
       RETURNING id, name, price, category`,
      [p.name, p.price, p.category ?? null]
    );
    return rows[0];
  }

  async update(id: number, p: Partial<Product>): Promise<Product | null> {
    const { rows } = await pool.query(
      `UPDATE products
         SET name = COALESCE($2, name),
             price = COALESCE($3, price),
             category = COALESCE($4, category)
       WHERE id = $1
       RETURNING id, name, price, category`,
      [id, p.name ?? null, p.price ?? null, p.category ?? null]
    );
    return rows[0] || null;
  }

  async delete(id: number): Promise<void> {
    await pool.query('DELETE FROM products WHERE id = $1', [id]);
  }
}