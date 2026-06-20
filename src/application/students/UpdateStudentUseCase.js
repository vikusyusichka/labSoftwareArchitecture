const NotFoundError = require('../../domain/errors/NotFoundError');

class UpdateStudentUseCase {
  constructor({ studentRepository }) {
    this.studentRepository = studentRepository;
  }

  async execute({ id, tutorId, updates }) {
    const student = await this.studentRepository.findByIdForTutor(id, tutorId);

    if (!student) {
      throw new NotFoundError('Student not found');
    }

    student.update(updates);
    const savedStudent = await this.studentRepository.save(student);

    return { student: savedStudent };
  }
}

module.exports = UpdateStudentUseCase;
