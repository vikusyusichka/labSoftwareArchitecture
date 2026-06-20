const Student = require('../entities/Student');

class StudentFactory {
  createForTutor({ tutorId, fullName, subject, email }) {
    return new Student({
      tutorId,
      fullName,
      subject,
      email,
      status: 'active',
      balance: 0,
    });
  }
}

module.exports = StudentFactory;
