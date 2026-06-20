const express = require('express');
const {
  commands,
  queries,
} = require('../../../modules/core/public-api');

const {
  RegisterTutorCommand,
} = commands.auth;

const {
  LoginTutorQuery,
} = queries.auth;

function createAuthRouter({ registerTutorCommandHandler, loginTutorQueryHandler, requireAuth }) {
  const router = express.Router();

  router.post('/register', async (req, res, next) => {
    try {
      const command = new RegisterTutorCommand({
        email: req.body.email,
        password: req.body.password,
        fullName: req.body.fullName,
      });

      const result = await registerTutorCommandHandler.execute(command);

      return res.status(201).json({ id: result.id });
    } catch (error) {
      return next(error);
    }
  });

  router.post('/login', async (req, res, next) => {
    try {
      const query = new LoginTutorQuery({
        email: req.body.email,
        password: req.body.password,
      });

      const result = await loginTutorQueryHandler.execute(query);

      return res.status(200).json(result);
    } catch (error) {
      return next(error);
    }
  });

  router.get('/me', requireAuth, async (req, res) => {
    return res.status(200).json({ user: req.user });
  });

  return router;
}

module.exports = createAuthRouter;
