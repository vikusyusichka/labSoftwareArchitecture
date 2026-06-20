class UpdateSessionCommand {
    constructor({ id, tutorId, updates }) {
      this.id = id;
      this.tutorId = tutorId;
      this.updates = updates;
    }
  }
  
  module.exports = UpdateSessionCommand;
