import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';

import {
    addProductToOrder,
    createOrder,
    currentOrder,
} from '../handlers/orders.js';
import {
    createProduct,
    deleteProduct,
    indexProducts,
    showProduct,
    updateProduct,
} from '../handlers/products.js';
import { authenticate, create, destroy, index, show } from '../handlers/users.js';

const router = Router();

router.get('/health', (_req, res) => res.json({ ok: true }));

// users
router.post('/users', create);
router.post('/users/auth', authenticate);
router.get('/users', requireAuth, index);
router.get('/users/:id', requireAuth, show);
router.delete('/users/:id', requireAuth, destroy);

// products
router.get('/products', indexProducts);
router.get('/products/:id', showProduct);
router.post('/products', requireAuth, createProduct);
router.put('/products/:id', requireAuth, updateProduct);
router.delete('/products/:id', requireAuth, deleteProduct);

// orders
router.post('/orders', requireAuth, createOrder);
router.get('/orders/:userId/current', requireAuth, currentOrder);
router.post('/orders/:id/products', requireAuth, addProductToOrder);

export default router;