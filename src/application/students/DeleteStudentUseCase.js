const NotFoundError = require('../../domain/errors/NotFoundError');
const ConflictError = require('../../domain/errors/ConflictError');

class DeleteStudentUseCase {
  constructor({ studentRepository, sessionRepository }) {
    this.studentRepository = studentRepository;
    this.sessionRepository = sessionRepository;
  }

  async execute({ id, tutorId }) {
    const student = await this.studentRepository.findByIdForTutor(id, tutorId);

    if (!student) {
      throw new NotFoundError('Student not found');
    }

    const hasFutureSessions = await this.sessionRepository.hasFutureScheduledForStudent(id, tutorId);

    if (hasFutureSessions) {
      throw new ConflictError('Cannot delete student with future scheduled sessions');
    }

    await this.studentRepository.deleteByIdForTutor(id, tutorId);

    return { deleted: true };
  }
}

module.exports = DeleteStudentUseCase;
