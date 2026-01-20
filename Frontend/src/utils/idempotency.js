import crypto from 'crypto-js';

export const generateIdempotencyKey = () => crypto.randomUUID();
