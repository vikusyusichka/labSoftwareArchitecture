const request = require('supertest');
const createApp = require('../../src/app');
const { createDependencies } = require('../../src/app');
const Session = require('../../src/domain/entities/Session');

function createTestContext() {
  const dependencies = createDependencies();
  const app = createApp(dependencies);

  return { app, dependencies };
}

async function registerAndLogin(app, user = {}) {
  const payload = {
    email: user.email || 'alex@example.com',
    password: user.password || 'secret1',
    fullName: user.fullName || 'Alex Rivera',
  };

  await request(app).post('/api/auth/register').send(payload);

  const loginResponse = await request(app).post('/api/auth/login').send({
    email: payload.email,
    password: payload.password,
  });

  return {
    token: loginResponse.body.token,
    user: loginResponse.body.user,
  };
}

async function createStudentViaApi(app, token, payload = {}) {
  const response = await request(app)
    .post('/api/students')
    .set('Authorization', `Bearer ${token}`)
    .send({
      fullName: payload.fullName || 'Egor Petrov',
      subject: payload.subject || 'Math',
      email: payload.email || 'egor@example.com',
    });

  return response.body.student;
}

async function createPastSession(dependencies, { tutorId, studentId }) {
  const session = new Session({
    tutorId,
    studentId,
    startsAt: '2020-07-01T10:00:00.000Z',
    endsAt: '2020-07-01T11:00:00.000Z',
    topic: 'Old lesson',
    allowPast: true,
  });

  return dependencies.repositories.sessionRepository.save(session);
}

module.exports = {
  createTestContext,
  registerAndLogin,
  createStudentViaApi,
  createPastSession,
};
