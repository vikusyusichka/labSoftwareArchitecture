const NotFoundError = require('../../../domain/errors/NotFoundError');

class GetSessionQueryHandler {
  constructor({ sessionReadRepository }) {
    this.sessionReadRepository = sessionReadRepository;
  }

  async execute(query) {
    const session = await this.sessionReadRepository.findByIdForTutor(query.id, query.tutorId);

    if (!session) {
      throw new NotFoundError('Session not found');
    }

    return { session };
  }
}

module.exports = GetSessionQueryHandler;
