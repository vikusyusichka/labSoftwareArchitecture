function createAuthMiddleware({ tokenService, getCurrentUserUseCase }) {
    return async function requireAuth(req, res, next) {
      const header = req.headers.authorization;
  
      if (!header || !header.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Unauthorized' });
      }
  
      const token = header.slice('Bearer '.length);
  
      try {
        const payload = tokenService.verify(token);
        const { user } = await getCurrentUserUseCase.execute({ userId: payload.sub });
        req.user = user;
        return next();
      } catch (error) {
        return res.status(401).json({ message: 'Unauthorized' });
      }
    };
  }
  
  module.exports = createAuthMiddleware;
