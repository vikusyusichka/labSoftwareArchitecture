const request = require('supertest');
const {
  createTestContext,
  registerAndLogin,
  createStudentViaApi,
  createSessionViaApi,
  createPastSession,
} = require('./helpers');

async function createAuthorizedStudent(app) {
  const auth = await registerAndLogin(app);
  const student = await createStudentViaApi(app, auth.token);

  return { ...auth, student };
}

describe('Sessions API with CQS', () => {
  let app;
  let dependencies;

  beforeEach(() => {
    ({ app, dependencies } = createTestContext());
  });

  test('requires authentication', async () => {
    const response = await request(app).get('/api/sessions');

    expect(response.status).toBe(401);
  });

  test('create session command returns only id', async () => {
    const { token, student } = await createAuthorizedStudent(app);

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
    expect(response.body).toEqual({ id: 1 });
  });

  test('session detail query returns read model', async () => {
    const { token, student } = await createAuthorizedStudent(app);

    const session = await createSessionViaApi(app, token, {
      studentId: student.id,
      startsAt: '2035-07-01T10:00:00.000Z',
      endsAt: '2035-07-01T11:00:00.000Z',
      topic: 'Geometry',
    });

    const response = await request(app)
      .get(`/api/sessions/${session.id}`)
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.session).toMatchObject({
      id: session.id,
      studentId: student.id,
      topic: 'Geometry',
      status: 'scheduled',
    });
  });

  test('rejects past session', async () => {
    const { token, student } = await createAuthorizedStudent(app);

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
    const { token, student } = await createAuthorizedStudent(app);

    await createSessionViaApi(app, token, {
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

  test('list sessions query filters by studentId', async () => {
    const { token, student } = await createAuthorizedStudent(app);

    const secondStudent = await createStudentViaApi(app, token, {
      fullName: 'Second Student',
    });

    await createSessionViaApi(app, token, {
      studentId: student.id,
      startsAt: '2035-07-01T10:00:00.000Z',
      endsAt: '2035-07-01T11:00:00.000Z',
      topic: 'Geometry',
    });

    await createSessionViaApi(app, token, {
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
    expect(response.body.sessions[0]).toMatchObject({
      studentId: student.id,
      topic: 'Geometry',
    });
  });

  test('update session command returns only id and query shows updated topic', async () => {
    const { token, student } = await createAuthorizedStudent(app);

    const session = await createSessionViaApi(app, token, {
      studentId: student.id,
      startsAt: '2035-07-01T10:00:00.000Z',
      endsAt: '2035-07-01T11:00:00.000Z',
      topic: 'Geometry',
    });

    const updateResponse = await request(app)
      .patch(`/api/sessions/${session.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ topic: 'Algebra' });

    expect(updateResponse.status).toBe(200);
    expect(updateResponse.body).toEqual({ id: session.id });

    const getResponse = await request(app)
      .get(`/api/sessions/${session.id}`)
      .set('Authorization', `Bearer ${token}`);

    expect(getResponse.body.session.topic).toBe('Algebra');
  });

  test('does not complete future session', async () => {
    const { token, student } = await createAuthorizedStudent(app);

    const session = await createSessionViaApi(app, token, {
      studentId: student.id,
      startsAt: '2035-07-01T10:00:00.000Z',
      endsAt: '2035-07-01T11:00:00.000Z',
      topic: 'Geometry',
    });

    const response = await request(app)
      .patch(`/api/sessions/${session.id}/status`)
      .set('Authorization', `Bearer ${token}`)
      .send({ status: 'completed' });

    expect(response.status).toBe(409);
  });

  test('completes past session and prevents cancelling it later', async () => {
    const { token, user, student } = await createAuthorizedStudent(app);
    const session = await createPastSession(dependencies, {
      tutorId: user.id,
      studentId: student.id,
    });

    const completed = await request(app)
      .patch(`/api/sessions/${session.id}/status`)
      .set('Authorization', `Bearer ${token}`)
      .send({ status: 'completed' });

    expect(completed.status).toBe(200);
    expect(completed.body).toEqual({ id: session.id });

    const getCompleted = await request(app)
      .get(`/api/sessions/${session.id}`)
      .set('Authorization', `Bearer ${token}`);

    expect(getCompleted.body.session.status).toBe('completed');

    const cancelled = await request(app)
      .patch(`/api/sessions/${session.id}/status`)
      .set('Authorization', `Bearer ${token}`)
      .send({ status: 'cancelled' });

    expect(cancelled.status).toBe(409);
  });

  test('deletes session', async () => {
    const { token, student } = await createAuthorizedStudent(app);

    const session = await createSessionViaApi(app, token, {
      studentId: student.id,
      startsAt: '2035-07-01T10:00:00.000Z',
      endsAt: '2035-07-01T11:00:00.000Z',
      topic: 'Geometry',
    });

    const response = await request(app)
      .delete(`/api/sessions/${session.id}`)
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(204);
  });
});
