import { Request, Response, NextFunction } from 'express';
import SessionStore from 'express-session';

export interface AuthRequest extends Request {
  session: SessionStore.Session & {
    authenticated?: boolean;
    save?: (callback: (err?: any) => void) => void;
    destroy?: (callback: (err?: any) => void) => void;
  };
}

export function requireAuth(req: AuthRequest, res: Response, next: NextFunction): void {
  if (req.session?.authenticated) {
    next();
  } else {
    res.status(401).json({ error: 'Unauthorized' });
  }
}
