const createHttpApp = require('./presentation/http/app');
const { createCoreDependencies } = require('./modules/core/public-api');

function createDependencies(overrides = {}) {
  const core = createCoreDependencies(overrides.core || overrides);

  return {
    ...core,
    core,
  };
}

function createApp(dependencies = createDependencies()) {
  return createHttpApp(dependencies);
}

module.exports = createApp;
module.exports.createDependencies = createDependencies;
