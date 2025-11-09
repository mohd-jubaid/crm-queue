import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config';

export interface JwtPayload {
  sub: string; 
  role: 'admin'|'client'; 
  clientId: string 
}

export function auth(required = true) {
  return (req: Request, res: Response, next: NextFunction) => {
    const hdr = req.headers.authorization;
    if (!hdr) return required ? res.status(401).json({ message: 'Unauthorized' }) : next();
    try {
      const token = hdr.replace('Bearer ', '');
      const payload = jwt.verify(token, config.jwtSecret) as JwtPayload;
      (req as any).user = payload;
      next();
    } catch {
      return res.status(401).json({ message: 'Unauthorized' });
    }
  };
}

export function requireRole(role: 'admin'|'client') {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user as JwtPayload;
    if (!user || (role === 'admin' && user.role !== 'admin')) return res.status(403).json({ message: 'Forbidden' });
    next();
  };
}
