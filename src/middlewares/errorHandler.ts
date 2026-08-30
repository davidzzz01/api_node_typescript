import type { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { AppError } from '../errors';

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
    
    if (err instanceof AppError) {
        return res.status(err.status).json({ error: err.message });
    }

    if (err instanceof ZodError) {
        return res.status(400).json({
            error: 'Validation Error',
            details: err.issues
        });
    }

    if (err.code && err.code.startsWith('SQLITE_CONSTRAINT')) {
        return res.status(400).json({
            error: 'Database Constraint Violation',
            message: err.message
        });
    }

    console.error('[Error Handler]', err);
    res.status(500).json({
        error: 'Internal Server Error',
        message: process.env.NODE_ENV === 'production' ? 'Something went wrong' : err.message
    });
}
