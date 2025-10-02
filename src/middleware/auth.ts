import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

const TOKEN_SECRET = process.env.TOKEN_SECRET || 'secret';

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const hdr = req.headers.authorization || '';
  const [scheme, token] = hdr.split(' ');
  if (!scheme || !token || scheme.toLowerCase() !== 'bearer') {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    jwt.verify(token, TOKEN_SECRET);
    return next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}