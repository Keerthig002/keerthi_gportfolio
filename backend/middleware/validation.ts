import type { Request, Response, NextFunction } from 'express';
import type { ContactRequest } from '../../shared/portfolio.ts';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export interface ValidationResult {
  valid: boolean;
  data?: ContactRequest;
  fields?: Partial<Record<'name' | 'email' | 'message', string>>;
}

export function validateContactPayload(body: unknown): ValidationResult {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return {
      valid: false,
      fields: {
        name: 'Please enter your name.',
        email: 'Please enter a valid email address.',
        message: 'Please enter a message.',
      },
    };
  }

  const record = body as Record<string, unknown>;
  const rawName = typeof record.name === 'string' ? record.name.trim() : '';
  const rawEmail = typeof record.email === 'string' ? record.email.trim() : '';
  const rawMessage = typeof record.message === 'string' ? record.message.trim() : '';

  const fields: Partial<Record<'name' | 'email' | 'message', string>> = {};

  if (rawName.length < 2) {
    fields.name = 'Name must be at least 2 characters.';
  } else if (rawName.length > 100) {
    fields.name = 'Name must be 100 characters or fewer.';
  }

  if (!rawEmail || !EMAIL_PATTERN.test(rawEmail) || rawEmail.length > 160) {
    fields.email = 'Please provide a valid email address.';
  }

  if (rawMessage.length < 10) {
    fields.message = 'Message must be at least 10 characters.';
  } else if (rawMessage.length > 2000) {
    fields.message = 'Message must be 2000 characters or fewer.';
  }

  if (Object.keys(fields).length > 0) {
    return { valid: false, fields };
  }

  return {
    valid: true,
    data: {
      name: rawName,
      email: rawEmail,
      message: rawMessage,
    },
  };
}

export function createRateLimiter(maxRequests: number, windowMs: number) {
  const hits = new Map<string, number[]>();

  return (req: Request, res: Response, next: NextFunction): void => {
    const key = req.ip || 'unknown';
    const now = Date.now();
    const recent = (hits.get(key) ?? []).filter((ts) => now - ts < windowMs);

    if (recent.length >= maxRequests) {
      res.status(429).json({
        ok: false,
        error: 'Too many requests. Please wait a minute and try again.',
      });
      return;
    }

    recent.push(now);
    hits.set(key, recent);

    // Prevent unbounded growth of rate-limit map
    if (hits.size > 1000) {
      for (const [entryKey, timestamps] of hits.entries()) {
        const active = timestamps.filter((ts) => now - ts < windowMs);
        if (active.length === 0) {
          hits.delete(entryKey);
        } else {
          hits.set(entryKey, active);
        }
      }
    }

    next();
  };
}
