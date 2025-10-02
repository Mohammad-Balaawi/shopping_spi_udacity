import request from 'supertest';
import app from '../../build/server.js';
let token = '', userId = 0, orderId = 0, productId = 0;

describe('Orders Endpoints', () => {
beforeAll(async () => {
const u = await request(app).post('/api/users').send({ first_name: 'Buyer', last_name: 'One', email: 'buyer@shop.com', password: '123456' });
token = u.body.token; userId = u.body.user.id;
const p = await request(app).post('/api/products').set('Authorization', `Bearer ${token}`).send({ name: 'Ring', price: 200 });
productId = p.body.id;
});
it('create order', async () => { const res = await request(app).post('/api/orders').set('Authorization', `Bearer ${token}`).send({ user_id: userId, status: 'active' }); expect(res.status).toBe(201); orderId = res.body.id; });
it('add product', async () => { const res = await request(app).post(`/api/orders/${orderId}/products`).set('Authorization', `Bearer ${token}`).send({ product_id: productId, quantity: 3 }); expect(res.status).toBe(201); });
it('current order for user', async () => { const res = await request(app).get(`/api/orders/${userId}/current`).set('Authorization', `Bearer ${token}`); expect(res.status).toBe(200); expect(res.body.user_id).toBe(userId); });
});