const express = require('express');
const {
  commands,
  queries,
} = require('../../../modules/core/public-api');

const {
  CreateSessionCommand,
  UpdateSessionCommand,
  ChangeSessionStatusCommand,
  DeleteSessionCommand,
} = commands.sessions;

const {
  ListSessionsQuery,
  GetSessionQuery,
} = queries.sessions;

function createSessionsRouter({
  createSessionCommandHandler,
  updateSessionCommandHandler,
  changeSessionStatusCommandHandler,
  deleteSessionCommandHandler,
  listSessionsQueryHandler,
  getSessionQueryHandler,
}) {
  const router = express.Router();

  router.post('/', async (req, res, next) => {
    try {
      const command = new CreateSessionCommand({
        tutorId: req.user.id,
        studentId: req.body.studentId,
        startsAt: req.body.startsAt,
        endsAt: req.body.endsAt,
        topic: req.body.topic,
      });

      const result = await createSessionCommandHandler.execute(command);

      return res.status(201).json({ id: result.id });
    } catch (error) {
      return next(error);
    }
  });

  router.get('/', async (req, res, next) => {
    try {
      const query = new ListSessionsQuery({
        tutorId: req.user.id,
        studentId: req.query.studentId,
      });

      const result = await listSessionsQueryHandler.execute(query);

      return res.status(200).json(result);
    } catch (error) {
      return next(error);
    }
  });

  router.get('/:id', async (req, res, next) => {
    try {
      const query = new GetSessionQuery({
        id: req.params.id,
        tutorId: req.user.id,
      });

      const result = await getSessionQueryHandler.execute(query);

      return res.status(200).json(result);
    } catch (error) {
      return next(error);
    }
  });

  router.patch('/:id', async (req, res, next) => {
    try {
      const command = new UpdateSessionCommand({
        id: req.params.id,
        tutorId: req.user.id,
        updates: req.body,
      });

      const result = await updateSessionCommandHandler.execute(command);

      return res.status(200).json({ id: result.id });
    } catch (error) {
      return next(error);
    }
  });

  router.patch('/:id/status', async (req, res, next) => {
    try {
      const command = new ChangeSessionStatusCommand({
        id: req.params.id,
        tutorId: req.user.id,
        status: req.body.status,
      });

      const result = await changeSessionStatusCommandHandler.execute(command);

      return res.status(200).json({ id: result.id });
    } catch (error) {
      return next(error);
    }
  });

  router.delete('/:id', async (req, res, next) => {
    try {
      const command = new DeleteSessionCommand({
        id: req.params.id,
        tutorId: req.user.id,
      });

      await deleteSessionCommandHandler.execute(command);

      return res.status(204).send();
    } catch (error) {
      return next(error);
    }
  });

  return router;
}

module.exports = createSessionsRouter;
