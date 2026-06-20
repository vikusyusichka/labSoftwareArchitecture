const request = require('supertest');
const {
  createTestContext,
  registerAndLogin,
  createStudentViaApi,
  createSessionViaApi,
} = require('./helpers');

describe('Analytics API', () => {
  let app;
  let dependencies;

  beforeEach(() => {
    ({ app, dependencies } = createTestContext());
  });

  test('requires authentication', async () => {
    const response = await request(app).get('/api/analytics/summary');

    expect(response.status).toBe(401);
  });

  test('returns eventually consistent analytics summary', async () => {
    const { token } = await registerAndLogin(app);

    const student = await createStudentViaApi(app, token, {
      fullName: 'Egor Petrov',
      subject: 'Math',
      email: 'egor@example.com',
    });

    await createSessionViaApi(app, token, {
      studentId: student.id,
      startsAt: '2035-07-01T10:00:00.000Z',
      endsAt: '2035-07-01T11:00:00.000Z',
      topic: 'Geometry',
    });

    await dependencies.core.eventBus.drain();

    const response = await request(app)
      .get('/api/analytics/summary')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.summary).toMatchObject({
      tutorId: 1,
      studentsCreated: 1,
      sessionsScheduled: 1,
      subjects: {
        Math: 1,
      },
    });
  });
});
