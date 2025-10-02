import { ProductModel } from '../../build/models/product.js';
const model = new ProductModel();
describe('ProductModel', () => {
let id = 0;
it('creates', async () => { const p = await model.create({ name: 'Silver Ring', price: 199.99, category: 'jewelry' }); id = p.id!; expect(p.name).toBe('Silver Ring'); });
it('indexes', async () => { const list = await model.index(); expect(list.length).toBeGreaterThan(0); });
it('shows', async () => { const p = await model.show(id); expect(p?.id).toBe(id); });
});