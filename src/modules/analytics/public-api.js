const InMemoryAnalyticsRepository = require('./infrastructure/InMemoryAnalyticsRepository');
const CoreEventAcl = require('./infrastructure/acl/CoreEventAcl');

const RecordStudentCreatedAnalyticsHandler = require('./application/handlers/RecordStudentCreatedAnalyticsHandler');
const RecordSessionScheduledAnalyticsHandler = require('./application/handlers/RecordSessionScheduledAnalyticsHandler');

const {
  GetTutorAnalyticsSummaryQuery,
  GetTutorAnalyticsSummaryQueryHandler,
} = require('./application/queries');

function createAnalyticsModule({ eventBus, overrides = {} }) {
  const analyticsRepository = overrides.analyticsRepository || new InMemoryAnalyticsRepository();
  const coreEventAcl = overrides.coreEventAcl || new CoreEventAcl();

  const recordStudentCreatedAnalyticsHandler = new RecordStudentCreatedAnalyticsHandler({
    analyticsRepository,
    coreEventAcl,
  });

  const recordSessionScheduledAnalyticsHandler = new RecordSessionScheduledAnalyticsHandler({
    analyticsRepository,
    coreEventAcl,
  });

  if (eventBus) {
    eventBus.subscribe('StudentCreated', (event) => recordStudentCreatedAnalyticsHandler.handle(event));
    eventBus.subscribe('SessionScheduled', (event) => recordSessionScheduledAnalyticsHandler.handle(event));
  }

  const queryHandlers = {
    getTutorAnalyticsSummaryQueryHandler: new GetTutorAnalyticsSummaryQueryHandler({
      analyticsRepository,
    }),
  };

  return {
    repositories: {
      analyticsRepository,
    },

    acl: {
      coreEventAcl,
    },

    eventHandlers: {
      recordStudentCreatedAnalyticsHandler,
      recordSessionScheduledAnalyticsHandler,
    },

    queryHandlers,
  };
}

module.exports = {
  createAnalyticsModule,

  queries: {
    GetTutorAnalyticsSummaryQuery,
  },
};
