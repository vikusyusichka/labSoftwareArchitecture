class InMemoryDatabase {
    constructor() {
      this.reset();
    }
  
    reset() {
      this.users = [];
      this.students = [];
      this.sessions = [];
      this.counters = {
        users: 1,
        students: 1,
        sessions: 1,
      };
    }
  
    nextId(collectionName) {
      const id = this.counters[collectionName];
      this.counters[collectionName] += 1;
      return id;
    }
  }
  
  module.exports = InMemoryDatabase;
