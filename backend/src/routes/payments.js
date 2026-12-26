import { Router } from 'express';
import crypto from 'node:crypto';
import Razorpay from 'razorpay';
import { Payment } from '../models/index.js';

const router = Router();

// Prices live on the server (in paise). Replace with the client's real items.
const ITEMS = { 'sample-training': 100 };

const matches = (secret, data, signature) => {
  const a = Buffer.from(crypto.createHmac('sha256', secret).update(data).digest('hex'));
  const b = Buffer.from(String(signature));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
};

router.post('/order', async (req, res) => {
  const { RAZORPAY_KEY_ID: key_id, RAZORPAY_KEY_SECRET: key_secret } = process.env;
  if (!key_id || !key_secret) return res.status(503).json({ message: 'Payments not set up' });
  const item = String(req.body?.item);
  if (!Object.hasOwn(ITEMS, item)) return res.status(400).json({ message: 'Unknown item' });
  const order = await new Razorpay({ key_id, key_secret }).orders.create({ amount: ITEMS[item], currency: 'INR' });
  await Payment.create({ orderId: order.id, item, amount: order.amount });
  res.json({ orderId: order.id, amount: order.amount, keyId: key_id });
});

router.post('/verify', async (req, res) => {
  const { razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: sig } = req.body ?? {};
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret || !matches(secret, `${orderId}|${paymentId}`, sig))
    return res.status(400).json({ message: 'Payment not verified' });
  await Payment.updateOne({ orderId: String(orderId), status: 'created' }, { paymentId, status: 'verified' });
  res.json({ ok: true });
});

router.post('/webhook', async (req, res) => {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret || !req.rawBody || !matches(secret, req.rawBody, req.get('x-razorpay-signature')))
    return res.status(400).end();
  if (req.body.event === 'payment.captured') {
    const p = req.body.payload.payment.entity;
    await Payment.updateOne({ orderId: p.order_id }, { paymentId: p.id, status: 'paid' });
  }
  res.json({ ok: true });
});

export default router;
