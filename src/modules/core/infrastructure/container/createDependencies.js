const InMemoryDatabase = require('../persistence/InMemoryDatabase');

const InMemoryUserRepository = require('../persistence/repositories/InMemoryUserRepository');
const InMemoryStudentRepository = require('../persistence/repositories/InMemoryStudentRepository');
const InMemorySessionRepository = require('../persistence/repositories/InMemorySessionRepository');

const InMemoryUserReadRepository = require('../persistence/read-repositories/InMemoryUserReadRepository');
const InMemoryStudentReadRepository = require('../persistence/read-repositories/InMemoryStudentReadRepository');
const InMemorySessionReadRepository = require('../persistence/read-repositories/InMemorySessionReadRepository');

const InProcessEventBus = require('../events/InProcessEventBus');

const BcryptPasswordHasher = require('../security/BcryptPasswordHasher');
const JwtTokenService = require('../security/JwtTokenService');

const {
  InMemoryNotificationService,
  NotificationEventSubscriber,
} = require('../../notifications');

const { UserFactory, StudentFactory, SessionFactory } = require('../../domain/factories');

const {
  RegisterTutorCommandHandler,
} = require('../../application/commands/auth');

const {
  CreateStudentCommandHandler,
  UpdateStudentCommandHandler,
  DeleteStudentCommandHandler,
} = require('../../application/commands/students');

const {
  CreateSessionCommandHandler,
  UpdateSessionCommandHandler,
  ChangeSessionStatusCommandHandler,
  DeleteSessionCommandHandler,
} = require('../../application/commands/sessions');

const {
  LoginTutorQueryHandler,
  GetCurrentUserQueryHandler,
} = require('../../application/queries/auth');

const {
  ListStudentsQueryHandler,
  GetStudentQueryHandler,
} = require('../../application/queries/students');

const {
  ListSessionsQueryHandler,
  GetSessionQueryHandler,
} = require('../../application/queries/sessions');

function createDependencies(overrides = {}) {
  const database = overrides.database || new InMemoryDatabase();

  const userRepository = overrides.userRepository || new InMemoryUserRepository(database);
  const studentRepository = overrides.studentRepository || new InMemoryStudentRepository(database);
  const sessionRepository = overrides.sessionRepository || new InMemorySessionRepository(database);

  const userReadRepository = overrides.userReadRepository || new InMemoryUserReadRepository(database);
  const studentReadRepository = overrides.studentReadRepository || new InMemoryStudentReadRepository(database);
  const sessionReadRepository = overrides.sessionReadRepository || new InMemorySessionReadRepository(database);

  const eventBus = overrides.eventBus || new InProcessEventBus();

  const passwordHasher = overrides.passwordHasher || new BcryptPasswordHasher();
  const tokenService = overrides.tokenService || new JwtTokenService();

  const notificationService = overrides.notificationService
    || new InMemoryNotificationService(overrides.notificationOptions || {});

  const userFactory = overrides.userFactory || new UserFactory({
    userRepository,
    passwordHasher,
  });

  const studentFactory = overrides.studentFactory || new StudentFactory();

  const sessionFactory = overrides.sessionFactory || new SessionFactory({
    studentRepository,
    sessionRepository,
  });

  const commandHandlers = {
    registerTutorCommandHandler: new RegisterTutorCommandHandler({
      userFactory,
      userRepository,
    }),

    createStudentCommandHandler: new CreateStudentCommandHandler({
      studentFactory,
      studentRepository,
      eventBus,
    }),

    updateStudentCommandHandler: new UpdateStudentCommandHandler({
      studentRepository,
    }),

    deleteStudentCommandHandler: new DeleteStudentCommandHandler({
      studentRepository,
      sessionRepository,
    }),

    createSessionCommandHandler: new CreateSessionCommandHandler({
      sessionFactory,
      sessionRepository,
      notificationService,
      eventBus,
    }),

    updateSessionCommandHandler: new UpdateSessionCommandHandler({
      sessionRepository,
      sessionFactory,
    }),

    changeSessionStatusCommandHandler: new ChangeSessionStatusCommandHandler({
      sessionRepository,
    }),

    deleteSessionCommandHandler: new DeleteSessionCommandHandler({
      sessionRepository,
    }),
  };

  const queryHandlers = {
    loginTutorQueryHandler: new LoginTutorQueryHandler({
      userReadRepository,
      passwordHasher,
      tokenService,
    }),

    getCurrentUserQueryHandler: new GetCurrentUserQueryHandler({
      userReadRepository,
    }),

    listStudentsQueryHandler: new ListStudentsQueryHandler({
      studentReadRepository,
    }),

    getStudentQueryHandler: new GetStudentQueryHandler({
      studentReadRepository,
    }),

    listSessionsQueryHandler: new ListSessionsQueryHandler({
      sessionReadRepository,
    }),

    getSessionQueryHandler: new GetSessionQueryHandler({
      sessionReadRepository,
    }),
  };

  const notificationEventSubscriber = new NotificationEventSubscriber({
    eventBus,
    notificationService,
  });

  notificationEventSubscriber.register();

  return {
    database,

    repositories: {
      userRepository,
      studentRepository,
      sessionRepository,
    },

    readRepositories: {
      userReadRepository,
      studentReadRepository,
      sessionReadRepository,
    },

    eventBus,

    services: {
      passwordHasher,
    },

    tokenService,

    factories: {
      userFactory,
      studentFactory,
      sessionFactory,
    },

    notifications: {
      notificationService,
      notificationEventSubscriber,
    },

    commandHandlers,
    queryHandlers,
  };
}

module.exports = createDependencies;
