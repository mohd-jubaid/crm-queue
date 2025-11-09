import { Request, Response, NextFunction } from 'express';

export function withClientScope(req: Request, res: Response, next: NextFunction) {
  const user = (req as any).user;
  if (!user?.clientId) return res.status(400).json({ message: 'Missing client context' });
  (req as any).clientId = user.clientId;
  next();
}
