class UserRepositoryPort {
    async save(user) { throw new Error('Not implemented'); }
    async findById(id) { throw new Error('Not implemented'); }
    async findByEmail(email) { throw new Error('Not implemented'); }
    async existsByEmail(email) { throw new Error('Not implemented'); }
  }
  
  module.exports = UserRepositoryPort;
