import request from 'supertest';
import app from '../../build/server.js';
let token = '', productId = 0;

describe('Products Endpoints', () => {
beforeAll(async () => {
const res = await request(app).post('/api/users').send({ first_name: 'Admin', last_name: 'User', email: 'admin@shop.com', password: 'admin123' });
token = res.body.token;
});
it('create (protected)', async () => {
const res = await request(app).post('/api/products').set('Authorization', `Bearer ${token}`).send({ name: 'Silver Bracelet', price: 149.9, category: 'jewelry' });
expect(res.status).toBe(201); productId = res.body.id;
});
it('list', async () => { const res = await request(app).get('/api/products'); expect(res.status).toBe(200); expect(Array.isArray(res.body)).toBeTrue(); });
it('show', async () => { const res = await request(app).get(`/api/products/${productId}`); expect(res.status).toBe(200); expect(res.body.id).toBe(productId); });
});