class ListSessionsUseCase {
    constructor({ sessionRepository }) {
      this.sessionRepository = sessionRepository;
    }
  
    async execute({ tutorId, studentId }) {
      const sessions = await this.sessionRepository.listByTutorId(tutorId, { studentId });
      return { sessions };
    }
  }
  
  module.exports = ListSessionsUseCase;
