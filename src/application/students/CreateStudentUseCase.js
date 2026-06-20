class CreateStudentUseCase {
    constructor({ studentFactory, studentRepository }) {
      this.studentFactory = studentFactory;
      this.studentRepository = studentRepository;
    }
  
    async execute(input) {
      const student = this.studentFactory.createForTutor(input);
      const savedStudent = await this.studentRepository.save(student);
  
      return { student: savedStudent };
    }
  }
  
  module.exports = CreateStudentUseCase;
