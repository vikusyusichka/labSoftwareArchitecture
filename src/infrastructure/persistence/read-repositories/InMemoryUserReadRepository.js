class InMemoryUserReadRepository {
    constructor(database) {
      this.database = database;
    }
  
    async findAuthByEmail(email) {
      const normalizedEmail = String(email).toLowerCase();
  
      const user = this.database.users.find((item) => item.email === normalizedEmail);
  
      if (!user) return null;
  
      return {
        id: user.id,
        email: user.email,
        passwordHash: user.passwordHash,
        fullName: user.fullName,
        role: user.role,
        createdAt: user.createdAt,
      };
    }
  
    async findCurrentById(id) {
      const user = this.database.users.find((item) => item.id === Number(id));
  
      if (!user) return null;
  
      return {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
        createdAt: user.createdAt,
      };
    }
  }
  
  module.exports = InMemoryUserReadRepository;
