class CreateSessionUseCase {
    constructor({ sessionFactory, sessionRepository }) {
      this.sessionFactory = sessionFactory;
      this.sessionRepository = sessionRepository;
    }
  
    async execute(input) {
      const session = await this.sessionFactory.createScheduled(input);
      const savedSession = await this.sessionRepository.save(session);
  
      return { session: savedSession };
    }
  }
  
  module.exports = CreateSessionUseCase;
