import type { Request, Response } from 'express';
import jwt, { type Secret } from 'jsonwebtoken';
import { UserModel } from '../models/user.js';

const users = new UserModel();
const JWT_SECRET: Secret =
  process.env.JWT_SECRET ?? process.env.TOKEN_SECRET ?? 'secret';

// POST /users
export async function create(req: Request, res: Response) {
  try {
    let { first_name, last_name, email, password } = req.body || {};
    if (!first_name || !last_name || !email || !password) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    email = String(email).trim().toLowerCase();
    first_name = String(first_name).trim();
    last_name = String(last_name).trim();

    const { user, tokenPayload } = await users.create({
      first_name,
      last_name,
      email,
      password,
    });

    const token = jwt.sign(tokenPayload, JWT_SECRET, { expiresIn: '2h' });
    return res.status(201).json({ user, token });
  } catch (err: any) {
    if (err && err.code === '23505') {
      return res.status(409).json({ error: 'Email already exists' });
    }
    return res
      .status(400)
      .json({ error: err?.message ?? 'Failed to create user' });
  }
}

// POST /users/auth
export async function authenticate(req: Request, res: Response) {
  try {
    let { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ error: 'Missing credentials' });
    }

    email = String(email).trim().toLowerCase();
    password = String(password);

    const user = await users.authenticate(email, password);
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const token = jwt.sign(
      { sub: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '2h' }
    );
    return res.json({ user, token });
  } catch (err: any) {
    return res
      .status(400)
      .json({ error: err?.message ?? 'Failed to authenticate' });
  }
}

// GET /users
export async function index(_req: Request, res: Response) {
  try {
    const all = await users.index();
    return res.json(all);
  } catch {
    return res.status(500).json({ error: 'Failed to list users' });
  }
}

// GET /users/:id
export async function show(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    if (!Number.isFinite(id)) {
      return res.status(400).json({ error: 'Invalid id' });
    }
    const user = await users.show(id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    return res.json(user);
  } catch {
    return res.status(500).json({ error: 'Failed to get user' });
  }
}

// DELETE /users/:id
export async function destroy(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    if (!Number.isFinite(id)) {
      return res.status(400).json({ error: 'Invalid id' });
    }
    await users.delete(id);
    return res.status(204).send();
  } catch {
    return res.status(500).json({ error: 'Failed to delete user' });
  }
}