const express = require('express');
const { serializeStudent } = require('../serializers/student.serializer');

function createStudentsRouter({
  createStudentUseCase,
  listStudentsUseCase,
  getStudentUseCase,
  updateStudentUseCase,
  deleteStudentUseCase,
}) {
  const router = express.Router();

  router.post('/', async (req, res, next) => {
    try {
      const { student } = await createStudentUseCase.execute({
        tutorId: req.user.id,
        fullName: req.body.fullName,
        subject: req.body.subject,
        email: req.body.email,
      });

      return res.status(201).json({ student: serializeStudent(student) });
    } catch (error) {
      return next(error);
    }
  });

  router.get('/', async (req, res, next) => {
    try {
      const { students } = await listStudentsUseCase.execute({ tutorId: req.user.id });
      return res.status(200).json({ students: students.map(serializeStudent) });
    } catch (error) {
      return next(error);
    }
  });

  router.get('/:id', async (req, res, next) => {
    try {
      const { student } = await getStudentUseCase.execute({
        id: req.params.id,
        tutorId: req.user.id,
      });

      return res.status(200).json({ student: serializeStudent(student) });
    } catch (error) {
      return next(error);
    }
  });

  router.patch('/:id', async (req, res, next) => {
    try {
      const { student } = await updateStudentUseCase.execute({
        id: req.params.id,
        tutorId: req.user.id,
        updates: req.body,
      });

      return res.status(200).json({ student: serializeStudent(student) });
    } catch (error) {
      return next(error);
    }
  });

  router.delete('/:id', async (req, res, next) => {
    try {
      await deleteStudentUseCase.execute({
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

module.exports = createStudentsRouter;
