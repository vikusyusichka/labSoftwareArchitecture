const User = require('../entities/User');
const Email = require('../value-objects/Email');
const ValidationError = require('../errors/ValidationError');
const ConflictError = require('../errors/ConflictError');

class UserFactory {
  constructor({ userRepository, passwordHasher }) {
    this.userRepository = userRepository;
    this.passwordHasher = passwordHasher;
  }

  async createTutor({ email, password, fullName }) {
    const normalizedEmail = new Email(email);

    if (typeof password !== 'string' || password.length < 6) {
      throw new ValidationError('Invalid user', ['password must contain at least 6 characters']);
    }

    const alreadyExists = await this.userRepository.existsByEmail(normalizedEmail.toString());

    if (alreadyExists) {
      throw new ConflictError('Email is already registered');
    }

    const passwordHash = await this.passwordHasher.hash(password);

    return new User({
      email: normalizedEmail,
      passwordHash,
      fullName,
      role: 'tutor',
    });
  }
}

module.exports = UserFactory;
