class GetTutorAnalyticsSummaryQueryHandler {
    constructor({ analyticsRepository }) {
      this.analyticsRepository = analyticsRepository;
    }
  
    async execute(query) {
      const projection = await this.analyticsRepository.getByTutorId(query.tutorId);
  
      return {
        summary: projection.toReadModel(),
      };
    }
  }
  
  module.exports = GetTutorAnalyticsSummaryQueryHandler;
