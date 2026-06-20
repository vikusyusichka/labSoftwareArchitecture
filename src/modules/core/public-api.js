module.exports = {
    createCoreDependencies: require('./infrastructure/container/createDependencies'),
  
    commands: require('./application/commands'),
    queries: require('./application/queries'),
    events: require('./application/events'),
  
    errors: require('./domain/errors'),
  };
