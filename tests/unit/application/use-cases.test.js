const { UserFactory, StudentFactory, SessionFactory } = require('../../../src/domain/factories');
const User = require('../../../src/domain/entities/User');
const Student = require('../../../src/domain/entities/Student');
const Session = require('../../../src/domain/entities/Session');
const RegisterTutorUseCase = require('../../../src/application/auth/RegisterTutorUseCase');
const LoginTutorUseCase = require('../../../src/application/auth/LoginTutorUseCase');
const CreateStudentUseCase = require('../../../src/application/students/CreateStudentUseCase');
const DeleteStudentUseCase = require('../../../src/application/students/DeleteStudentUseCase');
const CreateSessionUseCase = require('../../../src/application/sessions/CreateSessionUseCase');
const ConflictError = require('../../../src/domain/errors/ConflictError');
const UnauthorizedError = require('../../../src/domain/errors/UnauthorizedError');

function createPasswordHasher() {
  return {
    hash: jest.fn(async (password) => `hashed:${password}`),
    compare: jest.fn(async (password, hash) => hash === `hashed:${password}`),
  };
}

describe('Application use cases', () => {
  test('RegisterTutorUseCase creates and saves tutor', async () => {
    const passwordHasher = createPasswordHasher();
    const userRepository = {
      existsByEmail: jest.fn(async () => false),
      save: jest.fn(async (user) => new User({ ...user, id: 1 })),
    };
    const userFactory = new UserFactory({ userRepository, passwordHasher });
    const useCase = new RegisterTutorUseCase({ userFactory, userRepository });

    const result = await useCase.execute({
      email: 'alex@example.com',
      password: 'secret1',
      fullName: 'Alex Rivera',
    });

    expect(result.user.id).toBe(1);
    expect(userRepository.save).toHaveBeenCalledTimes(1);
  });

  test('LoginTutorUseCase rejects wrong password', async () => {
    const useCase = new LoginTutorUseCase({
      userRepository: {
        findByEmail: jest.fn(async () => new User({
          id: 1,
          email: 'alex@example.com',
          passwordHash: 'hashed:secret1',
          fullName: 'Alex Rivera',
        })),
      },
      passwordHasher: createPasswordHasher(),
      tokenService: { sign: jest.fn(() => 'token') },
    });

    await expect(useCase.execute({
      email: 'alex@example.com',
      password: 'wrong-password',
    })).rejects.toThrow(UnauthorizedError);
  });

  test('CreateStudentUseCase saves student from factory', async () => {
    const studentRepository = {
      save: jest.fn(async (student) => new Student({ ...student, id: 1 })),
    };
    const useCase = new CreateStudentUseCase({
      studentFactory: new StudentFactory(),
      studentRepository,
    });

    const result = await useCase.execute({
      tutorId: 1,
      fullName: 'Egor Petrov',
      subject: 'Math',
      email: 'egor@example.com',
    });

    expect(result.student.id).toBe(1);
    expect(studentRepository.save).toHaveBeenCalledTimes(1);
  });

  test('DeleteStudentUseCase rejects student with future sessions', async () => {
    const useCase = new DeleteStudentUseCase({
      studentRepository: {
        findByIdForTutor: jest.fn(async () => new Student({
          id: 1,
          tutorId: 1,
          fullName: 'Egor Petrov',
          subject: 'Math',
        })),
      },
      sessionRepository: {
        hasFutureScheduledForStudent: jest.fn(async () => true),
      },
    });

    await expect(useCase.execute({ id: 1, tutorId: 1 })).rejects.toThrow(ConflictError);
  });

  test('CreateSessionUseCase saves session from domain factory', async () => {
    const sessionRepository = {
      hasOverlap: jest.fn(async () => false),
      save: jest.fn(async (session) => new Session({
        id: 1,
        tutorId: session.tutorId,
        studentId: session.studentId,
        startsAt: session.timeRange.startsAt,
        endsAt: session.timeRange.endsAt,
        topic: session.topic,
      })),
    };
    const sessionFactory = new SessionFactory({
      studentRepository: {
        findByIdForTutor: jest.fn(async () => new Student({
          id: 1,
          tutorId: 1,
          fullName: 'Egor Petrov',
          subject: 'Math',
        })),
      },
      sessionRepository,
    });
    const useCase = new CreateSessionUseCase({ sessionFactory, sessionRepository });

    const result = await useCase.execute({
      tutorId: 1,
      studentId: 1,
      startsAt: '2035-07-01T10:00:00.000Z',
      endsAt: '2035-07-01T11:00:00.000Z',
      topic: 'Geometry',
    });

    expect(result.session.id).toBe(1);
    expect(sessionRepository.save).toHaveBeenCalledTimes(1);
  });
});
