const NotFoundError = require('../../../domain/errors/NotFoundError');

class GetStudentQueryHandler {
  constructor({ studentReadRepository }) {
    this.studentReadRepository = studentReadRepository;
  }

  async execute(query) {
    const student = await this.studentReadRepository.findByIdForTutor(query.id, query.tutorId);

    if (!student) {
      throw new NotFoundError('Student not found');
    }

    return { student };
  }
}

module.exports = GetStudentQueryHandler;
