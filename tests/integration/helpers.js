const request = require('supertest');
const createApp = require('../../src/modules/core/app');
const { createDependencies } = require('../../src/modules/core/app');
const Session = require('../../src/modules/core/domain/entities/Session');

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

  const registerResponse = await request(app)
    .post('/api/auth/register')
    .send(payload);

  const loginResponse = await request(app)
    .post('/api/auth/login')
    .send({
      email: payload.email,
      password: payload.password,
    });

  return {
    token: loginResponse.body.token,
    user: loginResponse.body.user,
    id: registerResponse.body.id,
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

  return {
    id: response.body.id,
  };
}

async function createSessionViaApi(app, token, payload) {
  const response = await request(app)
    .post('/api/sessions')
    .set('Authorization', `Bearer ${token}`)
    .send(payload);

  return {
    id: response.body.id,
  };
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
  createSessionViaApi,
  createPastSession,
};
