const { StudentCreatedEvent } = require('../../events');

class CreateStudentCommandHandler {
  constructor({ studentFactory, studentRepository, eventBus = null }) {
    this.studentFactory = studentFactory;
    this.studentRepository = studentRepository;
    this.eventBus = eventBus;
  }

  async execute(command) {
    const student = this.studentFactory.createForTutor({
      tutorId: command.tutorId,
      fullName: command.fullName,
      subject: command.subject,
      email: command.email,
    });

    const savedStudent = await this.studentRepository.save(student);

    if (this.eventBus) {
      this.eventBus.publish(new StudentCreatedEvent({
        tutorId: savedStudent.tutorId,
        studentId: savedStudent.id,
        fullName: savedStudent.fullName,
        subject: savedStudent.subject,
        email: savedStudent.email ? savedStudent.email.toString() : null,
      }));
    }

    return { id: savedStudent.id };
  }
}

module.exports = CreateStudentCommandHandler;
