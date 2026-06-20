class ListStudentsUseCase {
    constructor({ studentRepository }) {
      this.studentRepository = studentRepository;
    }
  
    async execute({ tutorId }) {
      const students = await this.studentRepository.listByTutorId(tutorId);
      return { students };
    }
  }
  
  module.exports = ListStudentsUseCase;
