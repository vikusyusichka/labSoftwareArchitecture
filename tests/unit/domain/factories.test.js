const { UserFactory, StudentFactory, SessionFactory } = require('../../../src/modules/core/domain/factories');
const ConflictError = require('../../../src/modules/core/domain/errors/ConflictError');
const NotFoundError = require('../../../src/modules/core/domain/errors/NotFoundError');

function createPasswordHasher() {
  return {
    hash: jest.fn(async (password) => `hashed:${password}`),
    compare: jest.fn(async (password, hash) => hash === `hashed:${password}`),
  };
}

describe('Domain factories', () => {
  test('UserFactory creates tutor and hashes password', async () => {
    const userRepository = {
      existsByEmail: jest.fn(async () => false),
    };
    const passwordHasher = createPasswordHasher();
    const factory = new UserFactory({ userRepository, passwordHasher });

    const user = await factory.createTutor({
      email: 'alex@example.com',
      password: 'secret1',
      fullName: 'Alex Rivera',
    });

    expect(user.email.toString()).toBe('alex@example.com');
    expect(user.passwordHash).toBe('hashed:secret1');
    expect(userRepository.existsByEmail).toHaveBeenCalledWith('alex@example.com');
  });

  test('UserFactory rejects duplicate email', async () => {
    const factory = new UserFactory({
      userRepository: { existsByEmail: jest.fn(async () => true) },
      passwordHasher: createPasswordHasher(),
    });

    await expect(factory.createTutor({
      email: 'alex@example.com',
      password: 'secret1',
      fullName: 'Alex Rivera',
    })).rejects.toThrow(ConflictError);
  });

  test('StudentFactory creates active student for tutor', () => {
    const factory = new StudentFactory();
    const student = factory.createForTutor({
      tutorId: 10,
      fullName: 'Egor Petrov',
      subject: 'Math',
      email: 'egor@example.com',
    });

    expect(student.tutorId).toBe(10);
    expect(student.status).toBe('active');
    expect(student.balance).toBe(0);
  });

  test('SessionFactory checks that student belongs to tutor', async () => {
    const factory = new SessionFactory({
      studentRepository: { findByIdForTutor: jest.fn(async () => null) },
      sessionRepository: { hasOverlap: jest.fn(async () => false) },
    });

    await expect(factory.createScheduled({
      tutorId: 1,
      studentId: 999,
      startsAt: '2035-07-01T10:00:00.000Z',
      endsAt: '2035-07-01T11:00:00.000Z',
      topic: 'Geometry',
    })).rejects.toThrow(NotFoundError);
  });

  test('SessionFactory rejects overlapping slot', async () => {
    const factory = new SessionFactory({
      studentRepository: { findByIdForTutor: jest.fn(async () => ({ id: 1 })) },
      sessionRepository: { hasOverlap: jest.fn(async () => true) },
    });

    await expect(factory.createScheduled({
      tutorId: 1,
      studentId: 1,
      startsAt: '2035-07-01T10:00:00.000Z',
      endsAt: '2035-07-01T11:00:00.000Z',
      topic: 'Geometry',
    })).rejects.toThrow(ConflictError);
  });
});
