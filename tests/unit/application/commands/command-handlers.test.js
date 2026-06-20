const {
    RegisterTutorCommand,
    RegisterTutorCommandHandler,
  } = require('../../../../src/modules/core/application/commands/auth');
  const {
    CreateStudentCommand,
    CreateStudentCommandHandler,
    DeleteStudentCommand,
    DeleteStudentCommandHandler,
  } = require('../../../../src/modules/core/application/commands/students');
  const {
    CreateSessionCommand,
    CreateSessionCommandHandler,
  } = require('../../../../src/modules/core/application/commands/sessions');
  
  const { UserFactory, StudentFactory, SessionFactory } = require('../../../../src/modules/core/domain/factories');
  const User = require('../../../../src/modules/core/domain/entities/User');
  const Student = require('../../../../src/modules/core/domain/entities/Student');
  const Session = require('../../../../src/modules/core/domain/entities/Session');
  const ConflictError = require('../../../../src/modules/core/domain/errors/ConflictError');
  
  function createPasswordHasher() {
    return {
      hash: jest.fn(async (password) => `hashed:${password}`),
      compare: jest.fn(async (password, hash) => hash === `hashed:${password}`),
    };
  }
  
  describe('Command handlers', () => {
    test('RegisterTutorCommandHandler creates user and returns only id', async () => {
      const passwordHasher = createPasswordHasher();
  
      const userRepository = {
        existsByEmail: jest.fn(async () => false),
        save: jest.fn(async (user) => new User({
          id: 1,
          email: user.email,
          passwordHash: user.passwordHash,
          fullName: user.fullName,
          role: user.role,
        })),
      };
  
      const userFactory = new UserFactory({
        userRepository,
        passwordHasher,
      });
  
      const handler = new RegisterTutorCommandHandler({
        userFactory,
        userRepository,
      });
  
      const command = new RegisterTutorCommand({
        email: 'alex@example.com',
        password: 'secret1',
        fullName: 'Alex Rivera',
      });
  
      const result = await handler.execute(command);
  
      expect(result).toEqual({ id: 1 });
      expect(userRepository.save).toHaveBeenCalledTimes(1);
    });
  
    test('CreateStudentCommandHandler creates student and returns only id', async () => {
      const studentRepository = {
        save: jest.fn(async (student) => new Student({
          id: 1,
          tutorId: student.tutorId,
          fullName: student.fullName,
          subject: student.subject,
          email: student.email ? student.email.toString() : null,
        })),
      };
  
      const handler = new CreateStudentCommandHandler({
        studentFactory: new StudentFactory(),
        studentRepository,
      });
  
      const command = new CreateStudentCommand({
        tutorId: 1,
        fullName: 'Egor Petrov',
        subject: 'Math',
        email: 'egor@example.com',
      });
  
      const result = await handler.execute(command);
  
      expect(result).toEqual({ id: 1 });
      expect(studentRepository.save).toHaveBeenCalledTimes(1);
    });
  
    test('DeleteStudentCommandHandler rejects student with future sessions', async () => {
      const handler = new DeleteStudentCommandHandler({
        studentRepository: {
          findByIdForTutor: jest.fn(async () => new Student({
            id: 1,
            tutorId: 1,
            fullName: 'Egor Petrov',
            subject: 'Math',
          })),
          deleteByIdForTutor: jest.fn(),
        },
        sessionRepository: {
          hasFutureScheduledForStudent: jest.fn(async () => true),
        },
      });
  
      const command = new DeleteStudentCommand({
        id: 1,
        tutorId: 1,
      });
  
      await expect(handler.execute(command)).rejects.toThrow(ConflictError);
    });
  
    test('CreateSessionCommandHandler rejects overlapping slot through domain factory', async () => {
      const sessionRepository = {
        hasOverlap: jest.fn(async () => true),
        save: jest.fn(),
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
  
      const handler = new CreateSessionCommandHandler({
        sessionFactory,
        sessionRepository,
      });
  
      const command = new CreateSessionCommand({
        tutorId: 1,
        studentId: 1,
        startsAt: '2035-07-01T10:00:00.000Z',
        endsAt: '2035-07-01T11:00:00.000Z',
        topic: 'Geometry',
      });
  
      await expect(handler.execute(command)).rejects.toThrow(ConflictError);
      expect(sessionRepository.save).not.toHaveBeenCalled();
    });
  
    test('CreateSessionCommandHandler saves session and returns only id', async () => {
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
  
      const handler = new CreateSessionCommandHandler({
        sessionFactory,
        sessionRepository,
      });
  
      const command = new CreateSessionCommand({
        tutorId: 1,
        studentId: 1,
        startsAt: '2035-07-01T10:00:00.000Z',
        endsAt: '2035-07-01T11:00:00.000Z',
        topic: 'Geometry',
      });
  
      const result = await handler.execute(command);
  
      expect(result).toEqual({ id: 1 });
      expect(sessionRepository.save).toHaveBeenCalledTimes(1);
    });
  });
