class DeleteStudentCommand {
    constructor({ id, tutorId }) {
      this.id = id;
      this.tutorId = tutorId;
    }
  }
  
  module.exports = DeleteStudentCommand;
