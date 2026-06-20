class ListStudentsQueryHandler {
    constructor({ studentReadRepository }) {
      this.studentReadRepository = studentReadRepository;
    }
  
    async execute(query) {
      const students = await this.studentReadRepository.listByTutorId(query.tutorId);
  
      return { students };
    }
  }
  
  module.exports = ListStudentsQueryHandler;
