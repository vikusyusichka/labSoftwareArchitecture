const TutorAnalyticsProjection = require('../domain/TutorAnalyticsProjection');

class InMemoryAnalyticsRepository {
  constructor() {
    this.projections = new Map();
    this.processedActivities = new Set();
  }

  async getByTutorId(tutorId) {
    const key = String(tutorId);

    if (!this.projections.has(key)) {
      this.projections.set(key, new TutorAnalyticsProjection({ tutorId }));
    }

    return this.projections.get(key);
  }

  async save(projection) {
    this.projections.set(String(projection.tutorId), projection);
    return projection;
  }

  async hasProcessed(activityId) {
    return this.processedActivities.has(activityId);
  }

  async markProcessed(activityId) {
    this.processedActivities.add(activityId);
  }

  async tryMarkProcessed(activityId) {
    if (this.processedActivities.has(activityId)) {
      return false;
    }

    this.processedActivities.add(activityId);
    return true;
  }

  async clear() {
    this.projections.clear();
    this.processedActivities.clear();
  }
}

module.exports = InMemoryAnalyticsRepository;
