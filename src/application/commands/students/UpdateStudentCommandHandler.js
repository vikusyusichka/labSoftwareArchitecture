const NotFoundError = require('../../../domain/errors/NotFoundError');

class UpdateStudentCommandHandler {
  constructor({ studentRepository }) {
    this.studentRepository = studentRepository;
  }

  async execute(command) {
    const student = await this.studentRepository.findByIdForTutor(command.id, command.tutorId);

    if (!student) {
      throw new NotFoundError('Student not found');
    }

    student.update(command.updates);

    const savedStudent = await this.studentRepository.save(student);

    return { id: savedStudent.id };
  }
}

module.exports = UpdateStudentCommandHandler;
