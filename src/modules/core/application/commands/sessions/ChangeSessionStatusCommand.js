class ChangeSessionStatusCommand {
    constructor({ id, tutorId, status }) {
      this.id = id;
      this.tutorId = tutorId;
      this.status = status;
    }
  }
  
  module.exports = ChangeSessionStatusCommand;
