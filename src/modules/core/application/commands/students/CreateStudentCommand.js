class CreateStudentCommand {
    constructor({ tutorId, fullName, subject, email }) {
      this.tutorId = tutorId;
      this.fullName = fullName;
      this.subject = subject;
      this.email = email;
    }
  }
  
  module.exports = CreateStudentCommand;
