class StudentRepositoryPort {
    async save(student) { throw new Error('Not implemented'); }
    async listByTutorId(tutorId) { throw new Error('Not implemented'); }
    async findByIdForTutor(id, tutorId) { throw new Error('Not implemented'); }
    async deleteByIdForTutor(id, tutorId) { throw new Error('Not implemented'); }
  }
  
  module.exports = StudentRepositoryPort;
