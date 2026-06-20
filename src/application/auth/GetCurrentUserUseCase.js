const UnauthorizedError = require('../../domain/errors/UnauthorizedError');

class GetCurrentUserUseCase {
  constructor({ userRepository }) {
    this.userRepository = userRepository;
  }

  async execute({ userId }) {
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new UnauthorizedError();
    }

    return { user };
  }
}

module.exports = GetCurrentUserUseCase;
