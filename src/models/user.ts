import bcrypt from 'bcrypt';
import pool from '../database.js';

const PEPPER = process.env.BCRYPT_PASSWORD || '';
const SALT_ROUNDS = parseInt(process.env.SALT_ROUNDS || '10', 10);

export type User = {
  id?: number;
  first_name: string;
  last_name: string;
  email: string;
  password?: string;
};

type DbUser = {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  password_digest: string;
};

function hashPassword(plain: string) {
  return bcrypt.hashSync(plain + PEPPER, SALT_ROUNDS);
}

export class UserModel {
  async index(): Promise<Omit<User, 'password'>[]> {
    const { rows } = await pool.query(
      'SELECT id, first_name, last_name, email FROM users ORDER BY id'
    );
    return rows;
  }

  async show(id: number): Promise<Omit<User, 'password'> | null> {
    const { rows } = await pool.query(
      'SELECT id, first_name, last_name, email FROM users WHERE id = $1',
      [id]
    );
    return rows[0] || null;
  }

  async create(u: User): Promise<{
    user: Omit<User, 'password'>;
    tokenPayload: { sub: number; email: string };
  }> {
    const first = String(u.first_name).trim();
    const last = String(u.last_name).trim();
    const email = String(u.email).trim().toLowerCase();
    const password = String(u.password || '');

    const digest = hashPassword(password);
    const { rows } = await pool.query(
      `INSERT INTO users (first_name, last_name, email, password_digest)
       VALUES ($1, $2, $3, $4)
       RETURNING id, first_name, last_name, email`,
      [first, last, email, digest]
    );
    const user = rows[0];
    return { user, tokenPayload: { sub: user.id, email: user.email } };
  }

  async authenticate(
    emailRaw: string,
    passwordRaw: string
  ): Promise<Omit<User, 'password'> | null> {
    const email = String(emailRaw).trim().toLowerCase();
    const password = String(passwordRaw);

    const { rows } = await pool.query<DbUser>(
      `SELECT id, first_name, last_name, email, password_digest
       FROM users WHERE email = $1`,
      [email]
    );
    const row = rows[0];
    if (!row) return null;

    const ok = bcrypt.compareSync(password + PEPPER, row.password_digest);
    if (!ok) return null;

    return {
      id: row.id,
      first_name: row.first_name,
      last_name: row.last_name,
      email: row.email,
    };
  }

  async delete(id: number): Promise<void> {
    await pool.query('DELETE FROM users WHERE id = $1', [id]);
  }
}