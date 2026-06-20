const createHttpApp = require('./presentation/http/app');
const createDependencies = require('./infrastructure/container/createDependencies');

function createApp(dependencies = createDependencies()) {
  return createHttpApp(dependencies);
}

module.exports = createApp;
module.exports.createDependencies = createDependencies;
