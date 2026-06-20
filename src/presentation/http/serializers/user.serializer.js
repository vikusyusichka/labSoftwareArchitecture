function serializeUser(user) {
    if (!user) return null;
  
    return {
      id: user.id,
      email: user.email.toString(),
      fullName: user.fullName,
      role: user.role,
      createdAt: user.createdAt,
    };
  }
  
  module.exports = { serializeUser };
