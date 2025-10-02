import request from 'supertest';
import app from '../../build/server.js';
let token = '', userId = 0;


describe('Users Endpoints', () => {
it('register returns JWT', async () => {
const res = await request(app).post('/api/users').send({ first_name: 'Mohammad', last_name: 'Balaawi', email: 'mohammad@shop.com', password: 'pass1234' });
expect(res.status).toBe(201); token = res.body.token; userId = res.body.user.id; expect(token).toBeTruthy();
});
it('login returns JWT', async () => {
const res = await request(app).post('/api/users/auth').send({ email: 'mohammad@shop.com', password: 'pass1234' });
expect(res.status).toBe(200); expect(res.body.token).toBeTruthy();
});
it('protected index', async () => { const res = await request(app).get('/api/users').set('Authorization', `Bearer ${token}`); expect(res.status).toBe(200); });
it('protected show', async () => { const res = await request(app).get(`/api/users/${userId}`).set('Authorization', `Bearer ${token}`); expect(res.status).toBe(200); });
});