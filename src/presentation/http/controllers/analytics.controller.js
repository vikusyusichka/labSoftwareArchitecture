const express = require('express');
const {
  queries,
} = require('../../../modules/analytics/public-api');

const {
  GetTutorAnalyticsSummaryQuery,
} = queries;

function createAnalyticsRouter({
  getTutorAnalyticsSummaryQueryHandler,
}) {
  const router = express.Router();

  router.get('/summary', async (req, res, next) => {
    try {
      const query = new GetTutorAnalyticsSummaryQuery({
        tutorId: req.user.id,
      });

      const result = await getTutorAnalyticsSummaryQueryHandler.execute(query);

      return res.status(200).json(result);
    } catch (error) {
      return next(error);
    }
  });

  return router;
}

module.exports = createAnalyticsRouter;
