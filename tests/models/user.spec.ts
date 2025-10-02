import { UserModel } from '../../build/models/user.js';

const model = new UserModel();

describe('UserModel', () => {
  const u = {
    first_name: 'Mohammad',
    last_name: 'Balaawi',
    email: 'mohammad@example.com',
    password: 'pass1234'
  } as any;

  let id: number = 0;

  it('creates a user', async () => {
    const created = await model.create(u);
    id = created.user.id!;
    expect(created.user.email).toBe(u.email);
  });

  it('authenticates', async () => {
    const authd = await model.authenticate(u.email, u.password);
    expect(authd?.email).toBe(u.email);
  });

  it('indexes', async () => {
    const list = await model.index();
    expect(list.length).toBeGreaterThan(0);
  });

  it('shows', async () => {
    const user = await model.show(id);
    expect(user?.id).toBe(id);
  });
});