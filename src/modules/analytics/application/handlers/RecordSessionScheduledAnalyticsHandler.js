class RecordSessionScheduledAnalyticsHandler {
    constructor({ analyticsRepository, coreEventAcl }) {
      this.analyticsRepository = analyticsRepository;
      this.coreEventAcl = coreEventAcl;
    }
  
    async handle(coreEvent) {
      const activity = this.coreEventAcl.toSessionScheduledActivity(coreEvent);
  
      if (await this.analyticsRepository.hasProcessed(activity.activityId)) {
        return;
      }
  
      const projection = await this.analyticsRepository.getByTutorId(activity.tutorId);
  
      projection.recordSessionScheduled(activity);
  
      await this.analyticsRepository.save(projection);
      await this.analyticsRepository.markProcessed(activity.activityId);
    }
  }
  
  module.exports = RecordSessionScheduledAnalyticsHandler;
