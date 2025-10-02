import { Request, Response } from 'express';
import { OrderModel } from '../models/order.js';

const orderModel = new OrderModel();

export async function createOrder(req: Request, res: Response) {
     res.status(201).json(await orderModel.create(req.body)); 
    }

export async function currentOrder(req: Request, res: Response) {

const order = await orderModel.currentByUser(Number(req.params.userId));

if (!order) return res.status(404).json({ error: 'No active order' });
res.json(order);
}

export async function addProductToOrder(req: Request, res: Response) {
    
const order_id = Number(req.params.id);
const { product_id, quantity } = req.body;
res.status(201).json(await orderModel.addProduct({ order_id, product_id, quantity }));
}