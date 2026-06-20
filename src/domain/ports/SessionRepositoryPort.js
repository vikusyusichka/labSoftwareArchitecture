class SessionRepositoryPort {
    async save(session) { throw new Error('Not implemented'); }
    async listByTutorId(tutorId, filters) { throw new Error('Not implemented'); }
    async findByIdForTutor(id, tutorId) { throw new Error('Not implemented'); }
    async deleteByIdForTutor(id, tutorId) { throw new Error('Not implemented'); }
    async hasOverlap(tutorId, timeRange, excludeSessionId) { throw new Error('Not implemented'); }
    async hasFutureScheduledForStudent(studentId, tutorId) { throw new Error('Not implemented'); }
  }
  
  module.exports = SessionRepositoryPort;
