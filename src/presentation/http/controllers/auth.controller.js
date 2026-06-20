const express = require('express');
const { serializeUser } = require('../serializers/user.serializer');

function createAuthRouter({ registerTutorUseCase, loginTutorUseCase, requireAuth }) {
  const router = express.Router();

  router.post('/register', async (req, res, next) => {
    try {
      const { user } = await registerTutorUseCase.execute({
        email: req.body.email,
        password: req.body.password,
        fullName: req.body.fullName,
      });

      return res.status(201).json({ user: serializeUser(user) });
    } catch (error) {
      return next(error);
    }
  });

  router.post('/login', async (req, res, next) => {
    try {
      const { token, user } = await loginTutorUseCase.execute({
        email: req.body.email,
        password: req.body.password,
      });

      return res.status(200).json({ token, user: serializeUser(user) });
    } catch (error) {
      return next(error);
    }
  });

  router.get('/me', requireAuth, async (req, res) => {
    return res.status(200).json({ user: serializeUser(req.user) });
  });

  return router;
}

module.exports = createAuthRouter;
