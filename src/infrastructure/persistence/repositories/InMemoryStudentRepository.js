const StudentMapper = require('../mappers/StudentMapper');

class InMemoryStudentRepository {
  constructor(database) {
    this.database = database;
  }

  async save(student) {
    const record = StudentMapper.toPersistence(student);

    if (!record.id) {
      record.id = this.database.nextId('students');
      this.database.students.push(record);
      return StudentMapper.toDomain(record);
    }

    const index = this.database.students.findIndex((item) => item.id === Number(record.id));

    if (index === -1) {
      this.database.students.push(record);
    } else {
      this.database.students[index] = record;
    }

    return StudentMapper.toDomain(record);
  }

  async listByTutorId(tutorId) {
    return this.database.students
      .filter((student) => student.tutorId === Number(tutorId))
      .map(StudentMapper.toDomain);
  }

  async findByIdForTutor(id, tutorId) {
    const record = this.database.students.find(
      (student) => student.id === Number(id) && student.tutorId === Number(tutorId),
    );

    return StudentMapper.toDomain(record);
  }

  async deleteByIdForTutor(id, tutorId) {
    const index = this.database.students.findIndex(
      (student) => student.id === Number(id) && student.tutorId === Number(tutorId),
    );

    if (index === -1) return false;
    this.database.students.splice(index, 1);
    return true;
  }
}

module.exports = InMemoryStudentRepository;
