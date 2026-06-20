class ListSessionsQueryHandler {
    constructor({ sessionReadRepository }) {
      this.sessionReadRepository = sessionReadRepository;
    }
  
    async execute(query) {
      const sessions = await this.sessionReadRepository.listByTutorId(query.tutorId, {
        studentId: query.studentId,
      });
  
      return { sessions };
    }
  }
  
  module.exports = ListSessionsQueryHandler;
