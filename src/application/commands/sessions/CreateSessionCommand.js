class CreateSessionCommand {
    constructor({ tutorId, studentId, startsAt, endsAt, topic }) {
      this.tutorId = tutorId;
      this.studentId = studentId;
      this.startsAt = startsAt;
      this.endsAt = endsAt;
      this.topic = topic;
    }
  }
  
  module.exports = CreateSessionCommand;
