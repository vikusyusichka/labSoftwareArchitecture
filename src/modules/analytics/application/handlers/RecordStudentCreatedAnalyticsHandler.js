class RecordStudentCreatedAnalyticsHandler {
    constructor({ analyticsRepository, coreEventAcl }) {
      this.analyticsRepository = analyticsRepository;
      this.coreEventAcl = coreEventAcl;
    }
  
    async handle(coreEvent) {
      const activity = this.coreEventAcl.toStudentCreatedActivity(coreEvent);
  
      const shouldProcess = await this.analyticsRepository.tryMarkProcessed(activity.activityId);
  
      if (!shouldProcess) {
        return;
      }
  
      const projection = await this.analyticsRepository.getByTutorId(activity.tutorId);
  
      projection.recordStudentCreated(activity);
  
      await this.analyticsRepository.save(projection);
    }
  }
  
  module.exports = RecordStudentCreatedAnalyticsHandler;
