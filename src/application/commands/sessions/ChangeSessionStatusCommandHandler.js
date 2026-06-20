const NotFoundError = require('../../../domain/errors/NotFoundError');
const ValidationError = require('../../../domain/errors/ValidationError');

class ChangeSessionStatusCommandHandler {
  constructor({ sessionRepository }) {
    this.sessionRepository = sessionRepository;
  }

  async execute(command) {
    const session = await this.sessionRepository.findByIdForTutor(command.id, command.tutorId);

    if (!session) {
      throw new NotFoundError('Session not found');
    }

    if (command.status === 'cancelled') {
      session.cancel();
    } else if (command.status === 'completed') {
      session.complete();
    } else {
      throw new ValidationError('Invalid session status', ['status must be cancelled or completed']);
    }

    const savedSession = await this.sessionRepository.save(session);

    return { id: savedSession.id };
  }
}

module.exports = ChangeSessionStatusCommandHandler;
