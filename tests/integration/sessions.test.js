const request = require('supertest');
const createApp = require('../../src/app');
const { resetDatabase, createSession } = require('../../src/repositories/db');
const { registerAndLogin, createStudentViaApi } = require('./helpers');

const app = createApp();

async function createAuthorizedStudent() {
  const auth = await registerAndLogin(app);
  const student = await createStudentViaApi(app, auth.token);

  return { ...auth, student };
}

describe('Sessions API', () => {
  beforeEach(() => {
    resetDatabase();
  });

  test('requires authentication', async () => {
    const response = await request(app).get('/api/sessions');

    expect(response.status).toBe(401);
  });

  test('creates a session', async () => {
    const { token, student } = await createAuthorizedStudent();

    const response = await request(app)
      .post('/api/sessions')
      .set('Authorization', `Bearer ${token}`)
      .send({
        studentId: student.id,
        startsAt: '2035-07-01T10:00:00.000Z',
        endsAt: '2035-07-01T11:00:00.000Z',
        topic: 'Geometry',
      });

    expect(response.status).toBe(201);
    expect(response.body.session).toMatchObject({
      id: 1,
      studentId: student.id,
      topic: 'Geometry',
      status: 'scheduled',
    });
  });

  test('rejects past session', async () => {
    const { token, student } = await createAuthorizedStudent();

    const response = await request(app)
      .post('/api/sessions')
      .set('Authorization', `Bearer ${token}`)
      .send({
        studentId: student.id,
        startsAt: '2020-07-01T10:00:00.000Z',
        endsAt: '2020-07-01T11:00:00.000Z',
        topic: 'Old lesson',
      });

    expect(response.status).toBe(400);
  });

  test('rejects session for missing student', async () => {
    const { token } = await registerAndLogin(app);

    const response = await request(app)
      .post('/api/sessions')
      .set('Authorization', `Bearer ${token}`)
      .send({
        studentId: 999,
        startsAt: '2035-07-01T10:00:00.000Z',
        endsAt: '2035-07-01T11:00:00.000Z',
        topic: 'Geometry',
      });

    expect(response.status).toBe(404);
  });

  test('rejects overlapping session', async () => {
    const { token, student } = await createAuthorizedStudent();

    await request(app)
      .post('/api/sessions')
      .set('Authorization', `Bearer ${token}`)
      .send({
        studentId: student.id,
        startsAt: '2035-07-01T10:00:00.000Z',
        endsAt: '2035-07-01T11:00:00.000Z',
        topic: 'Geometry',
      });

    const response = await request(app)
      .post('/api/sessions')
      .set('Authorization', `Bearer ${token}`)
      .send({
        studentId: student.id,
        startsAt: '2035-07-01T10:30:00.000Z',
        endsAt: '2035-07-01T11:30:00.000Z',
        topic: 'Algebra',
      });

    expect(response.status).toBe(409);
  });

  test('filters sessions by studentId', async () => {
    const { token, student } = await createAuthorizedStudent();

    const secondStudent = await createStudentViaApi(app, token, {
      fullName: 'Second Student',
    });

    await request(app)
      .post('/api/sessions')
      .set('Authorization', `Bearer ${token}`)
      .send({
        studentId: student.id,
        startsAt: '2035-07-01T10:00:00.000Z',
        endsAt: '2035-07-01T11:00:00.000Z',
        topic: 'Geometry',
      });

    await request(app)
      .post('/api/sessions')
      .set('Authorization', `Bearer ${token}`)
      .send({
        studentId: secondStudent.id,
        startsAt: '2035-07-01T12:00:00.000Z',
        endsAt: '2035-07-01T13:00:00.000Z',
        topic: 'Grammar',
      });

    const response = await request(app)
      .get(`/api/sessions?studentId=${student.id}`)
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.sessions).toHaveLength(1);
    expect(response.body.sessions[0].studentId).toBe(student.id);
  });

  test('updates session topic', async () => {
    const { token, student } = await createAuthorizedStudent();

    const created = await request(app)
      .post('/api/sessions')
      .set('Authorization', `Bearer ${token}`)
      .send({
        studentId: student.id,
        startsAt: '2035-07-01T10:00:00.000Z',
        endsAt: '2035-07-01T11:00:00.000Z',
        topic: 'Geometry',
      });

    const response = await request(app)
      .patch(`/api/sessions/${created.body.session.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ topic: 'Algebra' });

    expect(response.status).toBe(200);
    expect(response.body.session.topic).toBe('Algebra');
  });

  test('does not complete future session', async () => {
    const { token, student } = await createAuthorizedStudent();

    const created = await request(app)
      .post('/api/sessions')
      .set('Authorization', `Bearer ${token}`)
      .send({
        studentId: student.id,
        startsAt: '2035-07-01T10:00:00.000Z',
        endsAt: '2035-07-01T11:00:00.000Z',
        topic: 'Geometry',
      });

    const response = await request(app)
      .patch(`/api/sessions/${created.body.session.id}/status`)
      .set('Authorization', `Bearer ${token}`)
      .send({ status: 'completed' });

    expect(response.status).toBe(409);
  });

  test('completes past session and prevents cancelling it later', async () => {
    const { token, user, student } = await createAuthorizedStudent();

    const session = createSession({
      tutorId: user.id,
      studentId: student.id,
      startsAt: '2020-07-01T10:00:00.000Z',
      endsAt: '2020-07-01T11:00:00.000Z',
      topic: 'Old lesson',
    });

    const completed = await request(app)
      .patch(`/api/sessions/${session.id}/status`)
      .set('Authorization', `Bearer ${token}`)
      .send({ status: 'completed' });

    expect(completed.status).toBe(200);
    expect(completed.body.session.status).toBe('completed');

    const cancelled = await request(app)
      .patch(`/api/sessions/${session.id}/status`)
      .set('Authorization', `Bearer ${token}`)
      .send({ status: 'cancelled' });

    expect(cancelled.status).toBe(409);
  });

  test('deletes session', async () => {
    const { token, student } = await createAuthorizedStudent();

    const created = await request(app)
      .post('/api/sessions')
      .set('Authorization', `Bearer ${token}`)
      .send({
        studentId: student.id,
        startsAt: '2035-07-01T10:00:00.000Z',
        endsAt: '2035-07-01T11:00:00.000Z',
        topic: 'Geometry',
      });

    const response = await request(app)
      .delete(`/api/sessions/${created.body.session.id}`)
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(204);
  });
});
