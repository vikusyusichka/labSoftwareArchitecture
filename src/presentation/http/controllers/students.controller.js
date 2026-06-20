const express = require('express');
const {
  commands,
  queries,
} = require('../../../modules/core/public-api');

const {
  CreateStudentCommand,
  UpdateStudentCommand,
  DeleteStudentCommand,
} = commands.students;

const {
  ListStudentsQuery,
  GetStudentQuery,
} = queries.students;

function createStudentsRouter({
  createStudentCommandHandler,
  updateStudentCommandHandler,
  deleteStudentCommandHandler,
  listStudentsQueryHandler,
  getStudentQueryHandler,
}) {
  const router = express.Router();

  router.post('/', async (req, res, next) => {
    try {
      const command = new CreateStudentCommand({
        tutorId: req.user.id,
        fullName: req.body.fullName,
        subject: req.body.subject,
        email: req.body.email,
      });

      const result = await createStudentCommandHandler.execute(command);

      return res.status(201).json({ id: result.id });
    } catch (error) {
      return next(error);
    }
  });

  router.get('/', async (req, res, next) => {
    try {
      const query = new ListStudentsQuery({
        tutorId: req.user.id,
      });

      const result = await listStudentsQueryHandler.execute(query);

      return res.status(200).json(result);
    } catch (error) {
      return next(error);
    }
  });

  router.get('/:id', async (req, res, next) => {
    try {
      const query = new GetStudentQuery({
        id: req.params.id,
        tutorId: req.user.id,
      });

      const result = await getStudentQueryHandler.execute(query);

      return res.status(200).json(result);
    } catch (error) {
      return next(error);
    }
  });

  router.patch('/:id', async (req, res, next) => {
    try {
      const command = new UpdateStudentCommand({
        id: req.params.id,
        tutorId: req.user.id,
        updates: req.body,
      });

      const result = await updateStudentCommandHandler.execute(command);

      return res.status(200).json({ id: result.id });
    } catch (error) {
      return next(error);
    }
  });

  router.delete('/:id', async (req, res, next) => {
    try {
      const command = new DeleteStudentCommand({
        id: req.params.id,
        tutorId: req.user.id,
      });

      await deleteStudentCommandHandler.execute(command);

      return res.status(204).send();
    } catch (error) {
      return next(error);
    }
  });

  return router;
}

module.exports = createStudentsRouter;
