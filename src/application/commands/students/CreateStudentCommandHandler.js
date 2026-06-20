class CreateStudentCommandHandler {
    constructor({ studentFactory, studentRepository }) {
      this.studentFactory = studentFactory;
      this.studentRepository = studentRepository;
    }
  
    async execute(command) {
      const student = this.studentFactory.createForTutor({
        tutorId: command.tutorId,
        fullName: command.fullName,
        subject: command.subject,
        email: command.email,
      });
  
      const savedStudent = await this.studentRepository.save(student);
  
      return { id: savedStudent.id };
    }
  }
  
  module.exports = CreateStudentCommandHandler;
