const InMemoryDatabase = require('../persistence/InMemoryDatabase');
const InMemoryUserRepository = require('../persistence/repositories/InMemoryUserRepository');
const InMemoryStudentRepository = require('../persistence/repositories/InMemoryStudentRepository');
const InMemorySessionRepository = require('../persistence/repositories/InMemorySessionRepository');
const BcryptPasswordHasher = require('../security/BcryptPasswordHasher');
const JwtTokenService = require('../security/JwtTokenService');

const { UserFactory, StudentFactory, SessionFactory } = require('../../domain/factories');
const {
  RegisterTutorUseCase,
  LoginTutorUseCase,
  GetCurrentUserUseCase,
} = require('../../application/auth');
const {
  CreateStudentUseCase,
  ListStudentsUseCase,
  GetStudentUseCase,
  UpdateStudentUseCase,
  DeleteStudentUseCase,
} = require('../../application/students');
const {
  CreateSessionUseCase,
  ListSessionsUseCase,
  GetSessionUseCase,
  UpdateSessionUseCase,
  ChangeSessionStatusUseCase,
  DeleteSessionUseCase,
} = require('../../application/sessions');

function createDependencies(overrides = {}) {
  const database = overrides.database || new InMemoryDatabase();

  const userRepository = overrides.userRepository || new InMemoryUserRepository(database);
  const studentRepository = overrides.studentRepository || new InMemoryStudentRepository(database);
  const sessionRepository = overrides.sessionRepository || new InMemorySessionRepository(database);
  const passwordHasher = overrides.passwordHasher || new BcryptPasswordHasher();
  const tokenService = overrides.tokenService || new JwtTokenService();

  const userFactory = overrides.userFactory || new UserFactory({ userRepository, passwordHasher });
  const studentFactory = overrides.studentFactory || new StudentFactory();
  const sessionFactory = overrides.sessionFactory || new SessionFactory({
    studentRepository,
    sessionRepository,
  });

  const useCases = {
    registerTutorUseCase: new RegisterTutorUseCase({ userFactory, userRepository }),
    loginTutorUseCase: new LoginTutorUseCase({ userRepository, passwordHasher, tokenService }),
    getCurrentUserUseCase: new GetCurrentUserUseCase({ userRepository }),

    createStudentUseCase: new CreateStudentUseCase({ studentFactory, studentRepository }),
    listStudentsUseCase: new ListStudentsUseCase({ studentRepository }),
    getStudentUseCase: new GetStudentUseCase({ studentRepository }),
    updateStudentUseCase: new UpdateStudentUseCase({ studentRepository }),
    deleteStudentUseCase: new DeleteStudentUseCase({ studentRepository, sessionRepository }),

    createSessionUseCase: new CreateSessionUseCase({ sessionFactory, sessionRepository }),
    listSessionsUseCase: new ListSessionsUseCase({ sessionRepository }),
    getSessionUseCase: new GetSessionUseCase({ sessionRepository }),
    updateSessionUseCase: new UpdateSessionUseCase({ sessionRepository, sessionFactory }),
    changeSessionStatusUseCase: new ChangeSessionStatusUseCase({ sessionRepository }),
    deleteSessionUseCase: new DeleteSessionUseCase({ sessionRepository }),
  };

  return {
    database,
    repositories: {
      userRepository,
      studentRepository,
      sessionRepository,
    },
    services: {
      passwordHasher,
    },
    tokenService,
    factories: {
      userFactory,
      studentFactory,
      sessionFactory,
    },
    useCases,
  };
}

module.exports = createDependencies;
