class InMemoryStudentReadRepository {
    constructor(database) {
      this.database = database;
    }
  
    async listByTutorId(tutorId) {
      return this.database.students
        .filter((student) => student.tutorId === Number(tutorId))
        .map((student) => ({
          id: student.id,
          tutorId: student.tutorId,
          fullName: student.fullName,
          subject: student.subject,
          email: student.email,
          status: student.status,
          balance: student.balance,
          createdAt: student.createdAt,
          updatedAt: student.updatedAt,
        }));
    }
  
    async findByIdForTutor(id, tutorId) {
      const student = this.database.students.find(
        (item) => item.id === Number(id) && item.tutorId === Number(tutorId),
      );
  
      if (!student) return null;
  
      return {
        id: student.id,
        tutorId: student.tutorId,
        fullName: student.fullName,
        subject: student.subject,
        email: student.email,
        status: student.status,
        balance: student.balance,
        createdAt: student.createdAt,
        updatedAt: student.updatedAt,
      };
    }
  }
  
  module.exports = InMemoryStudentReadRepository;
