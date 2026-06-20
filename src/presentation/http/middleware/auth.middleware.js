const {
    queries,
  } = require('../../../modules/core/public-api');
  
  const {
    GetCurrentUserQuery,
  } = queries.auth;
  
  function createAuthMiddleware({ tokenService, getCurrentUserQueryHandler }) {
    return async function requireAuth(req, res, next) {
      const header = req.headers.authorization;
  
      if (!header || !header.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Unauthorized' });
      }
  
      const token = header.slice('Bearer '.length);
  
      try {
        const payload = tokenService.verify(token);
  
        const query = new GetCurrentUserQuery({
          userId: payload.sub,
        });
  
        const { user } = await getCurrentUserQueryHandler.execute(query);
  
        req.user = user;
  
        return next();
      } catch (error) {
        return res.status(401).json({ message: 'Unauthorized' });
      }
    };
  }
  
  module.exports = createAuthMiddleware;
