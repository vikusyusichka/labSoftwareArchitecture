function serializeStudent(student) {
    if (!student) return null;
  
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
  
  module.exports = { serializeStudent };
