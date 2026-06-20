const NotFoundError = require('../../../domain/errors/NotFoundError');

class DeleteSessionCommandHandler {
  constructor({ sessionRepository }) {
    this.sessionRepository = sessionRepository;
  }

  async execute(command) {
    const session = await this.sessionRepository.findByIdForTutor(command.id, command.tutorId);

    if (!session) {
      throw new NotFoundError('Session not found');
    }

    await this.sessionRepository.deleteByIdForTutor(command.id, command.tutorId);

    return undefined;
  }
}

module.exports = DeleteSessionCommandHandler;
