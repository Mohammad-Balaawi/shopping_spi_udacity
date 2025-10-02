import { OrderModel } from '../../build/models/order.js';
import { ProductModel } from '../../build/models/product.js';
import { UserModel } from '../../build/models/user.js';

const orders = new OrderModel();
const products = new ProductModel();
const users = new UserModel();

describe('OrderModel', () => {
  let userId: number = 0, orderId: number = 0, productId: number = 0;

  beforeAll(async () => {
    const u = await users.create({
      first_name: 'Test',
      last_name: 'User',
      email: 't@u.com',
      password: '123456'
    });
    userId = u.user.id!;
    const p = await products.create({ name: 'Watch', price: 299 });
    productId = p.id!;
  });

  it('creates order', async () => {
    const o = await orders.create({ user_id: userId, status: 'active' });
    orderId = o.id!;
    expect(o.status).toBe('active');
  });

  it('adds product', async () => {
    const op = await orders.addProduct({ order_id: orderId, product_id: productId, quantity: 2 });
    expect(op.quantity).toBe(2);
  });

  it('gets current order', async () => {
    const curr = await orders.currentByUser(userId);
    expect(curr?.user_id).toBe(userId);
  });
});