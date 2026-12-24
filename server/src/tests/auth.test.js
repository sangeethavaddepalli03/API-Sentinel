const mongoose = require('mongoose');
const request = require('supertest');
const app = require('../app');
const connectDb = require('../config/db');
const User = require('../models/User');

const account = { name: 'Test User', email: 'qa@example.com', password: 'Passw0rd!123' };
const signUp = async () => {
  const agent = request.agent(app);
  const res = await agent.post('/api/auth/register').send(account);
  return { agent, res };
};

beforeAll(async () => {
  await connectDb();
  if (!mongoose.connection.name.endsWith('_test')) {
    throw new Error('Refusing to run: the database name must end with _test');
  }
  await User.init();
});
beforeEach(async() => {
  await User.deleteMany({})
});
afterAll(async () => {
  if (mongoose.connection.name?.endsWith('_test')) {
    await mongoose.connection.dropDatabase();
  }
  await mongoose.disconnect();
});

describe('authentication', () => {
  it('registers with a hashed password and an HttpOnly cookie', async () => {
    const { res } = await signUp();
    expect(res.status).toBe(201);
    expect(res.body.data.user.password).toBeUndefined();
    expect(res.headers['set-cookie'][0]).toMatch(/HttpOnly.*SameSite=Lax/);
    const stored = await User.findOne().select('+password');
    expect(stored.password).not.toBe(account.password);
  });

  it('rejects a duplicate email regardless of case', async () => {
    await signUp();
    const res = await request(app)
      .post('/api/auth/register')
      .send({ ...account, email: 'QA@Example.com' });
    expect(res.status).toBe(409);
  });

  it('rejects invalid input and query operators', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: { $ne: null }, password: 'x' });
    expect(res.status).toBe(400);
    expect(res.body.error.details[0].field).toBe('email');
  });

  it('logs in, and gives the same error for a bad password or email', async () => {
    await signUp();
    const login = (body) => request(app).post('/api/auth/login').send(body);
    const good = await login({ email: account.email, password: account.password });
    const badPassword = await login({ email: account.email, password: 'wrong' });
    const badEmail = await login({ email: 'no@example.com', password: 'wrong' });
    expect(good.status).toBe(200);
    expect(badPassword.status).toBe(401);
    expect(badEmail.body).toEqual(badPassword.body);
  });

  it('protects the profile and ends access on logout', async () => {
    expect((await request(app).get('/api/auth/me')).status).toBe(401);
    const { agent } = await signUp();
    const updated = await agent.patch('/api/auth/me').send({ name: 'New Name' });
    expect(updated.body.data.user.name).toBe('New Name');
    expect((await agent.post('/api/auth/logout')).status).toBe(204);
    expect((await agent.get('/api/auth/me')).status).toBe(401);
  });

  it('revokes old sessions when the password changes', async () => {
    const { agent, res } = await signUp();
    const oldCookie = res.headers['set-cookie'][0].split(';')[0];
    const changed = await agent
      .put('/api/auth/password')
      .send({ currentPassword: account.password, newPassword: 'N3wPassword!45' });
    expect(changed.status).toBe(200);
    const old = await request(app).get('/api/auth/me').set('Cookie', oldCookie);
    expect(old.status).toBe(401);
    expect((await agent.get('/api/auth/me')).status).toBe(200);
  });

  it('blocks writes from another origin', async () => {
    const res = await request(app)
      .post('/api/auth/logout')
      .set('Origin', 'https://evil.example');
    expect(res.status).toBe(403);
  });
});
