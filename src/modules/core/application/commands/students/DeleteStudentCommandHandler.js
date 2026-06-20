const NotFoundError = require('../../../domain/errors/NotFoundError');
const ConflictError = require('../../../domain/errors/ConflictError');

class DeleteStudentCommandHandler {
  constructor({ studentRepository, sessionRepository }) {
    this.studentRepository = studentRepository;
    this.sessionRepository = sessionRepository;
  }

  async execute(command) {
    const student = await this.studentRepository.findByIdForTutor(command.id, command.tutorId);

    if (!student) {
      throw new NotFoundError('Student not found');
    }

    const hasFutureSessions = await this.sessionRepository.hasFutureScheduledForStudent(
      command.id,
      command.tutorId,
    );

    if (hasFutureSessions) {
      throw new ConflictError('Cannot delete student with future scheduled sessions');
    }

    await this.studentRepository.deleteByIdForTutor(command.id, command.tutorId);

    return undefined;
  }
}

module.exports = DeleteStudentCommandHandler;
