class InMemorySessionReadRepository {
    constructor(database) {
      this.database = database;
    }
  
    async listByTutorId(tutorId, filters = {}) {
      return this.database.sessions
        .filter((session) => {
          if (session.tutorId !== Number(tutorId)) return false;
          if (filters.studentId && session.studentId !== Number(filters.studentId)) return false;
          return true;
        })
        .map((session) => ({
          id: session.id,
          tutorId: session.tutorId,
          studentId: session.studentId,
          startsAt: session.startsAt,
          endsAt: session.endsAt,
          topic: session.topic,
          status: session.status,
          createdAt: session.createdAt,
          updatedAt: session.updatedAt,
        }));
    }
  
    async findByIdForTutor(id, tutorId) {
      const session = this.database.sessions.find(
        (item) => item.id === Number(id) && item.tutorId === Number(tutorId),
      );
  
      if (!session) return null;
  
      return {
        id: session.id,
        tutorId: session.tutorId,
        studentId: session.studentId,
        startsAt: session.startsAt,
        endsAt: session.endsAt,
        topic: session.topic,
        status: session.status,
        createdAt: session.createdAt,
        updatedAt: session.updatedAt,
      };
    }
  }
  
  module.exports = InMemorySessionReadRepository;
