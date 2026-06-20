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
    getCurrentUserUseCase: dependencies.useCases.getCurrentUserUseCase,
  });

  app.use(express.json());

  app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok' });
  });

  app.use('/api/auth', createAuthRouter({
    registerTutorUseCase: dependencies.useCases.registerTutorUseCase,
    loginTutorUseCase: dependencies.useCases.loginTutorUseCase,
    requireAuth,
  }));

  app.use('/api/students', requireAuth, createStudentsRouter({
    createStudentUseCase: dependencies.useCases.createStudentUseCase,
    listStudentsUseCase: dependencies.useCases.listStudentsUseCase,
    getStudentUseCase: dependencies.useCases.getStudentUseCase,
    updateStudentUseCase: dependencies.useCases.updateStudentUseCase,
    deleteStudentUseCase: dependencies.useCases.deleteStudentUseCase,
  }));

  app.use('/api/sessions', requireAuth, createSessionsRouter({
    createSessionUseCase: dependencies.useCases.createSessionUseCase,
    listSessionsUseCase: dependencies.useCases.listSessionsUseCase,
    getSessionUseCase: dependencies.useCases.getSessionUseCase,
    updateSessionUseCase: dependencies.useCases.updateSessionUseCase,
    changeSessionStatusUseCase: dependencies.useCases.changeSessionStatusUseCase,
    deleteSessionUseCase: dependencies.useCases.deleteSessionUseCase,
  }));

  app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' });
  });

  app.use(errorMiddleware);

  return app;
}

module.exports = createHttpApp;
