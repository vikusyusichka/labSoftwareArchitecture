const NotFoundError = require('../../domain/errors/NotFoundError');

class GetSessionUseCase {
  constructor({ sessionRepository }) {
    this.sessionRepository = sessionRepository;
  }

  async execute({ id, tutorId }) {
    const session = await this.sessionRepository.findByIdForTutor(id, tutorId);

    if (!session) {
      throw new NotFoundError('Session not found');
    }

    return { session };
  }
}

module.exports = GetSessionUseCase;
