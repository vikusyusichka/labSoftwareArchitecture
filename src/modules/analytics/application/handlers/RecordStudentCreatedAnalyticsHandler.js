class RecordStudentCreatedAnalyticsHandler {
    constructor({ analyticsRepository, coreEventAcl }) {
      this.analyticsRepository = analyticsRepository;
      this.coreEventAcl = coreEventAcl;
    }
  
    async handle(coreEvent) {
      const activity = this.coreEventAcl.toStudentCreatedActivity(coreEvent);
  
      if (await this.analyticsRepository.hasProcessed(activity.activityId)) {
        return;
      }
  
      const projection = await this.analyticsRepository.getByTutorId(activity.tutorId);
  
      projection.recordStudentCreated(activity);
  
      await this.analyticsRepository.save(projection);
      await this.analyticsRepository.markProcessed(activity.activityId);
    }
  }
  
  module.exports = RecordStudentCreatedAnalyticsHandler;
