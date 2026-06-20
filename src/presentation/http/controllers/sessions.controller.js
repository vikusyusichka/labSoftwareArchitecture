const express = require('express');
const { serializeSession } = require('../serializers/session.serializer');

function createSessionsRouter({
  createSessionUseCase,
  listSessionsUseCase,
  getSessionUseCase,
  updateSessionUseCase,
  changeSessionStatusUseCase,
  deleteSessionUseCase,
}) {
  const router = express.Router();

  router.post('/', async (req, res, next) => {
    try {
      const { session } = await createSessionUseCase.execute({
        tutorId: req.user.id,
        studentId: req.body.studentId,
        startsAt: req.body.startsAt,
        endsAt: req.body.endsAt,
        topic: req.body.topic,
      });

      return res.status(201).json({ session: serializeSession(session) });
    } catch (error) {
      return next(error);
    }
  });

  router.get('/', async (req, res, next) => {
    try {
      const { sessions } = await listSessionsUseCase.execute({
        tutorId: req.user.id,
        studentId: req.query.studentId,
      });

      return res.status(200).json({ sessions: sessions.map(serializeSession) });
    } catch (error) {
      return next(error);
    }
  });

  router.get('/:id', async (req, res, next) => {
    try {
      const { session } = await getSessionUseCase.execute({
        id: req.params.id,
        tutorId: req.user.id,
      });

      return res.status(200).json({ session: serializeSession(session) });
    } catch (error) {
      return next(error);
    }
  });

  router.patch('/:id', async (req, res, next) => {
    try {
      const { session } = await updateSessionUseCase.execute({
        id: req.params.id,
        tutorId: req.user.id,
        updates: req.body,
      });

      return res.status(200).json({ session: serializeSession(session) });
    } catch (error) {
      return next(error);
    }
  });

  router.patch('/:id/status', async (req, res, next) => {
    try {
      const { session } = await changeSessionStatusUseCase.execute({
        id: req.params.id,
        tutorId: req.user.id,
        status: req.body.status,
      });

      return res.status(200).json({ session: serializeSession(session) });
    } catch (error) {
      return next(error);
    }
  });

  router.delete('/:id', async (req, res, next) => {
    try {
      await deleteSessionUseCase.execute({
        id: req.params.id,
        tutorId: req.user.id,
      });

      return res.status(204).send();
    } catch (error) {
      return next(error);
    }
  });

  return router;
}

module.exports = createSessionsRouter;
