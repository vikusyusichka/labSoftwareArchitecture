const express = require('express');
const createAuthRouter = require('./controllers/auth.controller');
const createStudentsRouter = require('./controllers/students.controller');
const createSessionsRouter = require('./controllers/sessions.controller');
const createAnalyticsRouter = require('./controllers/analytics.controller');
const createAuthMiddleware = require('./middleware/auth.middleware');
const errorMiddleware = require('./errors/error.middleware');

function createHttpApp(dependencies) {
  const app = express();

  const requireAuth = createAuthMiddleware({
    tokenService: dependencies.core.tokenService,
    getCurrentUserQueryHandler: dependencies.core.queryHandlers.getCurrentUserQueryHandler,
  });

  app.use(express.json());

  app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok' });
  });

  app.use('/api/auth', createAuthRouter({
    registerTutorCommandHandler: dependencies.core.commandHandlers.registerTutorCommandHandler,
    loginTutorQueryHandler: dependencies.core.queryHandlers.loginTutorQueryHandler,
    requireAuth,
  }));

  app.use('/api/students', requireAuth, createStudentsRouter({
    createStudentCommandHandler: dependencies.core.commandHandlers.createStudentCommandHandler,
    updateStudentCommandHandler: dependencies.core.commandHandlers.updateStudentCommandHandler,
    deleteStudentCommandHandler: dependencies.core.commandHandlers.deleteStudentCommandHandler,
    listStudentsQueryHandler: dependencies.core.queryHandlers.listStudentsQueryHandler,
    getStudentQueryHandler: dependencies.core.queryHandlers.getStudentQueryHandler,
  }));

  app.use('/api/sessions', requireAuth, createSessionsRouter({
    createSessionCommandHandler: dependencies.core.commandHandlers.createSessionCommandHandler,
    updateSessionCommandHandler: dependencies.core.commandHandlers.updateSessionCommandHandler,
    changeSessionStatusCommandHandler: dependencies.core.commandHandlers.changeSessionStatusCommandHandler,
    deleteSessionCommandHandler: dependencies.core.commandHandlers.deleteSessionCommandHandler,
    listSessionsQueryHandler: dependencies.core.queryHandlers.listSessionsQueryHandler,
    getSessionQueryHandler: dependencies.core.queryHandlers.getSessionQueryHandler,
  }));

  app.use('/api/analytics', requireAuth, createAnalyticsRouter({
    getTutorAnalyticsSummaryQueryHandler:
      dependencies.analytics.queryHandlers.getTutorAnalyticsSummaryQueryHandler,
  }));

  app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' });
  });

  app.use(errorMiddleware);

  return app;
}

module.exports = createHttpApp;
