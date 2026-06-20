const User = require('../../../domain/entities/User');

class UserMapper {
  static toDomain(record) {
    if (!record) return null;

    return new User({
      id: record.id,
      email: record.email,
      passwordHash: record.passwordHash,
      fullName: record.fullName,
      role: record.role,
      createdAt: record.createdAt,
    });
  }

  static toPersistence(user) {
    return {
      id: user.id,
      email: user.email.toString(),
      passwordHash: user.passwordHash,
      fullName: user.fullName,
      role: user.role,
      createdAt: user.createdAt,
    };
  }
}

module.exports = UserMapper;
