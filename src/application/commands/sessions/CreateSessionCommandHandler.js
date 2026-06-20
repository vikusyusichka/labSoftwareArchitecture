class CreateSessionCommandHandler {
    constructor({ sessionFactory, sessionRepository }) {
      this.sessionFactory = sessionFactory;
      this.sessionRepository = sessionRepository;
    }
  
    async execute(command) {
      const session = await this.sessionFactory.createScheduled({
        tutorId: command.tutorId,
        studentId: command.studentId,
        startsAt: command.startsAt,
        endsAt: command.endsAt,
        topic: command.topic,
      });
  
      const savedSession = await this.sessionRepository.save(session);
  
      return { id: savedSession.id };
    }
  }
  
  module.exports = CreateSessionCommandHandler;
