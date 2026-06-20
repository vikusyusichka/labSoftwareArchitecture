const NotFoundError = require('../../domain/errors/NotFoundError');
const ValidationError = require('../../domain/errors/ValidationError');

class ChangeSessionStatusUseCase {
  constructor({ sessionRepository }) {
    this.sessionRepository = sessionRepository;
  }

  async execute({ id, tutorId, status }) {
    const session = await this.sessionRepository.findByIdForTutor(id, tutorId);

    if (!session) {
      throw new NotFoundError('Session not found');
    }

    if (status === 'cancelled') {
      session.cancel();
    } else if (status === 'completed') {
      session.complete();
    } else {
      throw new ValidationError('Invalid session status', ['status must be cancelled or completed']);
    }

    const savedSession = await this.sessionRepository.save(session);

    return { session: savedSession };
  }
}

module.exports = ChangeSessionStatusUseCase;
