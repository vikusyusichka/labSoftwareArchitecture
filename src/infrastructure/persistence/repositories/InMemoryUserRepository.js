const UserMapper = require('../mappers/UserMapper');

class InMemoryUserRepository {
  constructor(database) {
    this.database = database;
  }

  async save(user) {
    const record = UserMapper.toPersistence(user);

    if (!record.id) {
      record.id = this.database.nextId('users');
      this.database.users.push(record);
      return UserMapper.toDomain(record);
    }

    const index = this.database.users.findIndex((item) => item.id === Number(record.id));

    if (index === -1) {
      this.database.users.push(record);
    } else {
      this.database.users[index] = record;
    }

    return UserMapper.toDomain(record);
  }

  async findById(id) {
    const record = this.database.users.find((user) => user.id === Number(id));
    return UserMapper.toDomain(record);
  }

  async findByEmail(email) {
    const normalizedEmail = String(email).toLowerCase();
    const record = this.database.users.find((user) => user.email === normalizedEmail);
    return UserMapper.toDomain(record);
  }

  async existsByEmail(email) {
    const normalizedEmail = String(email).toLowerCase();
    return this.database.users.some((user) => user.email === normalizedEmail);
  }
}

module.exports = InMemoryUserRepository;
