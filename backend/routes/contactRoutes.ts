import crypto from 'node:crypto';
import { Router } from 'express';
import { createRateLimiter, validateContactPayload } from '../middleware/validation.ts';
import type { ContactRequest } from '../../shared/portfolio.ts';

interface StoredInquiry extends ContactRequest {
  referenceId: string;
  receivedAt: string;
}

const MAX_INQUIRIES_IN_MEMORY = 100;
const recentInquiries: StoredInquiry[] = [];

const contactRateLimit = createRateLimiter(5, 60_000);

export const contactRouter = Router();

contactRouter.post('/contact', contactRateLimit, (req, res) => {
  const result = validateContactPayload(req.body);
  if (!result.valid || !result.data) {
    res.status(400).json({
      ok: false,
      error: 'Please check the highlighted fields and try again.',
      fields: result.fields,
    });
    return;
  }

  const referenceId = `MSG-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const receivedAt = new Date().toISOString();

  recentInquiries.unshift({
    ...result.data,
    referenceId,
    receivedAt,
  });

  if (recentInquiries.length > MAX_INQUIRIES_IN_MEMORY) {
    recentInquiries.length = MAX_INQUIRIES_IN_MEMORY;
  }

  res.status(201).json({
    ok: true,
    referenceId,
    receivedAt,
    message: 'Your inquiry has been received.',
  });
});
