const NotFoundError = require('../../domain/errors/NotFoundError');

class GetStudentUseCase {
  constructor({ studentRepository }) {
    this.studentRepository = studentRepository;
  }

  async execute({ id, tutorId }) {
    const student = await this.studentRepository.findByIdForTutor(id, tutorId);

    if (!student) {
      throw new NotFoundError('Student not found');
    }

    return { student };
  }
}

module.exports = GetStudentUseCase;
