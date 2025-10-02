import pool from '../../build/database.js';

beforeAll(async () => {
  await pool.query('TRUNCATE order_products, orders, products, users RESTART IDENTITY CASCADE;');
});