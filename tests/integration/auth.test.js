const request = require('supertest');
const { createTestContext, registerAndLogin } = require('./helpers');

describe('Auth API with CQS', () => {
  let app;

  beforeEach(() => {
    ({ app } = createTestContext());
  });

  test('register command returns only created user id', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'alex@example.com',
        password: 'secret1',
        fullName: 'Alex Rivera',
      });

    expect(response.status).toBe(201);
    expect(response.body).toEqual({ id: 1 });
  });

  test('rejects duplicate email', async () => {
    await request(app).post('/api/auth/register').send({
      email: 'alex@example.com',
      password: 'secret1',
      fullName: 'Alex Rivera',
    });

    const response = await request(app).post('/api/auth/register').send({
      email: 'alex@example.com',
      password: 'secret2',
      fullName: 'Alex Two',
    });

    expect(response.status).toBe(409);
  });

  test('login query returns token and user read model', async () => {
    await request(app).post('/api/auth/register').send({
      email: 'alex@example.com',
      password: 'secret1',
      fullName: 'Alex Rivera',
    });

    const response = await request(app).post('/api/auth/login').send({
      email: 'alex@example.com',
      password: 'secret1',
    });

    expect(response.status).toBe(200);
    expect(response.body.token).toEqual(expect.any(String));
    expect(response.body.user).toMatchObject({
      id: 1,
      email: 'alex@example.com',
      fullName: 'Alex Rivera',
      role: 'tutor',
    });
    expect(response.body.user.passwordHash).toBeUndefined();
  });

  test('rejects wrong password', async () => {
    await request(app).post('/api/auth/register').send({
      email: 'alex@example.com',
      password: 'secret1',
      fullName: 'Alex Rivera',
    });

    const response = await request(app).post('/api/auth/login').send({
      email: 'alex@example.com',
      password: 'wrong-password',
    });

    expect(response.status).toBe(401);
  });

  test('current user query is protected and returns read model', async () => {
    const { token } = await registerAndLogin(app);

    const response = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.user).toMatchObject({
      id: 1,
      email: 'alex@example.com',
      fullName: 'Alex Rivera',
      role: 'tutor',
    });
    expect(response.body.user.passwordHash).toBeUndefined();
  });

  test('protects current user endpoint without token', async () => {
    const response = await request(app).get('/api/auth/me');

    expect(response.status).toBe(401);
  });
});
