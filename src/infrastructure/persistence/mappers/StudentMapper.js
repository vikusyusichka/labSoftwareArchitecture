const Student = require('../../../domain/entities/Student');

class StudentMapper {
  static toDomain(record) {
    if (!record) return null;

    return new Student({
      id: record.id,
      tutorId: record.tutorId,
      fullName: record.fullName,
      subject: record.subject,
      email: record.email,
      status: record.status,
      balance: record.balance,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    });
  }

  static toPersistence(student) {
    return {
      id: student.id,
      tutorId: student.tutorId,
      fullName: student.fullName,
      subject: student.subject,
      email: student.email ? student.email.toString() : null,
      status: student.status,
      balance: student.balance,
      createdAt: student.createdAt,
      updatedAt: student.updatedAt,
    };
  }
}

module.exports = StudentMapper;
