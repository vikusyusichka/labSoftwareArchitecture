const express = require('express');
const createAuthRouter = require('./controllers/auth.controller');
const createStudentsRouter = require('./controllers/students.controller');
const createSessionsRouter = require('./controllers/sessions.controller');
const createAuthMiddleware = require('./middleware/auth.middleware');
const errorMiddleware = require('./errors/error.middleware');

function createHttpApp(dependencies) {
  const app = express();

  const requireAuth = createAuthMiddleware({
    tokenService: dependencies.tokenService,
    getCurrentUserQueryHandler: dependencies.queryHandlers.getCurrentUserQueryHandler,
  });

  app.use(express.json());

  app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok' });
  });

  app.use('/api/auth', createAuthRouter({
    registerTutorCommandHandler: dependencies.commandHandlers.registerTutorCommandHandler,
    loginTutorQueryHandler: dependencies.queryHandlers.loginTutorQueryHandler,
    requireAuth,
  }));

  app.use('/api/students', requireAuth, createStudentsRouter({
    createStudentCommandHandler: dependencies.commandHandlers.createStudentCommandHandler,
    updateStudentCommandHandler: dependencies.commandHandlers.updateStudentCommandHandler,
    deleteStudentCommandHandler: dependencies.commandHandlers.deleteStudentCommandHandler,
    listStudentsQueryHandler: dependencies.queryHandlers.listStudentsQueryHandler,
    getStudentQueryHandler: dependencies.queryHandlers.getStudentQueryHandler,
  }));

  app.use('/api/sessions', requireAuth, createSessionsRouter({
    createSessionCommandHandler: dependencies.commandHandlers.createSessionCommandHandler,
    updateSessionCommandHandler: dependencies.commandHandlers.updateSessionCommandHandler,
    changeSessionStatusCommandHandler: dependencies.commandHandlers.changeSessionStatusCommandHandler,
    deleteSessionCommandHandler: dependencies.commandHandlers.deleteSessionCommandHandler,
    listSessionsQueryHandler: dependencies.queryHandlers.listSessionsQueryHandler,
    getSessionQueryHandler: dependencies.queryHandlers.getSessionQueryHandler,
  }));

  app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' });
  });

  app.use(errorMiddleware);

  return app;
}

module.exports = createHttpApp;
