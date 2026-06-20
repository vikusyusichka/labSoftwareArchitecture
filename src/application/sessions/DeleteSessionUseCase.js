const NotFoundError = require('../../domain/errors/NotFoundError');

class DeleteSessionUseCase {
  constructor({ sessionRepository }) {
    this.sessionRepository = sessionRepository;
  }

  async execute({ id, tutorId }) {
    const session = await this.sessionRepository.findByIdForTutor(id, tutorId);

    if (!session) {
      throw new NotFoundError('Session not found');
    }

    await this.sessionRepository.deleteByIdForTutor(id, tutorId);

    return { deleted: true };
  }
}

module.exports = DeleteSessionUseCase;
