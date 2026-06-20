const createHttpApp = require('./presentation/http/app');
const { createCoreDependencies } = require('./modules/core/public-api');
const { createAnalyticsModule } = require('./modules/analytics/public-api');

function createDependencies(overrides = {}) {
  const core = createCoreDependencies(overrides.core || overrides);

  const analytics = createAnalyticsModule({
    eventBus: core.eventBus,
    overrides: overrides.analytics || {},
  });

  return {
    ...core,
    core,
    analytics,
  };
}

function createApp(dependencies = createDependencies()) {
  return createHttpApp(dependencies);
}

module.exports = createApp;
module.exports.createDependencies = createDependencies;
