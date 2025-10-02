import type { Request, Response } from 'express';
import { ProductModel } from '../models/product.js';

const productModel = new ProductModel();

export async function indexProducts(_req: Request, res: Response) {
  try {
    const rows = await productModel.index();
    return res.json(rows);
  } catch {
    return res.status(500).json({ error: 'Failed to list products' });
  }
}

export async function showProduct(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    if (!Number.isFinite(id)) {
      return res.status(400).json({ error: 'invalid id' });
    }
    const p = await productModel.show(id);
    if (!p) return res.status(404).json({ error: 'Product not found' });
    return res.json(p);
  } catch {
    return res.status(500).json({ error: 'Failed to get product' });
  }
}

export async function createProduct(req: Request, res: Response) {
  try {
    const { name, price, category } = req.body || {};
    if (!name || typeof price !== 'number' || !Number.isFinite(price)) {
      return res.status(400).json({ error: 'Invalid payload' });
    }
    const p = await productModel.create({ name, price, category });
    return res.status(201).json(p);
  } catch {
    return res.status(500).json({ error: 'Failed to create product' });
  }
}

export async function updateProduct(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    if (!Number.isFinite(id)) {
      return res.status(400).json({ error: 'invalid id' });
    }
    const payload = req.body || {};
    if (
      payload.price !== undefined &&
      (typeof payload.price !== 'number' || !Number.isFinite(payload.price))
    ) {
      return res.status(400).json({ error: 'invalid price' });
    }
    const updated = await productModel.update(id, payload);
    if (!updated) return res.status(404).json({ error: 'Product not found' });
    return res.json(updated);
  } catch {
    return res.status(500).json({ error: 'Failed to update product' });
  }
}

export async function deleteProduct(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    if (!Number.isFinite(id)) {
      return res.status(400).json({ error: 'invalid id' });
    }
    await productModel.delete(id);
    return res.status(204).send();
  } catch {
    return res.status(500).json({ error: 'Failed to delete product' });
  }
}