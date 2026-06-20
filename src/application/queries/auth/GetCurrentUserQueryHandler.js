const UnauthorizedError = require('../../../domain/errors/UnauthorizedError');

class GetCurrentUserQueryHandler {
  constructor({ userReadRepository }) {
    this.userReadRepository = userReadRepository;
  }

  async execute(query) {
    const user = await this.userReadRepository.findCurrentById(query.userId);

    if (!user) {
      throw new UnauthorizedError();
    }

    return { user };
  }
}

module.exports = GetCurrentUserQueryHandler;
