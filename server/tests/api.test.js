import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import request from 'supertest';
import { MongoMemoryServer } from 'mongodb-memory-server';
import app from '../src/app.js';

let db;
before(async () => {
  process.env.JWT_SECRET = 'test-secret';
  db = await MongoMemoryServer.create();
  await mongoose.connect(db.getUri());
});
after(async () => {
  await mongoose.disconnect();
  await db.stop();
});

test('register, create and move an incident', async () => {
  const signup = await request(app).post('/api/auth/register')
    .send({ name: 'Asha', email: 'asha@example.com', password: 'password123' });
  assert.equal(signup.status, 201);
  const auth = { Authorization: `Bearer ${signup.body.token}` };

  const created = await request(app).post('/api/incidents').set(auth)
    .send({ title: 'API down', service: 'Billing' });
  assert.equal(created.status, 201);
  const url = `/api/incidents/${created.body._id}`;

  const skip = await request(app).patch(url).set(auth).send({ status: 'Resolved' });
  assert.equal(skip.status, 400);
  const start = await request(app).patch(url).set(auth).send({ status: 'In Progress' });
  assert.equal(start.body.status, 'In Progress');
});

test('rejects requests without a token and invalid input', async () => {
  assert.equal((await request(app).get('/api/incidents')).status, 401);
  const bad = await request(app).post('/api/auth/login').send({ email: { $ne: null }, password: 'x' });
  assert.equal(bad.status, 400);
});
