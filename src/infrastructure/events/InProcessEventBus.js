class InProcessEventBus {
    constructor() {
      this.handlers = new Map();
      this.pending = new Set();
      this.errors = [];
    }
  
    subscribe(eventName, handler) {
      if (!this.handlers.has(eventName)) {
        this.handlers.set(eventName, []);
      }
  
      this.handlers.get(eventName).push(handler);
    }
  
    publish(event) {
      const handlers = this.handlers.get(event.name) || [];
  
      handlers.forEach((handler) => {
        const task = Promise.resolve()
          .then(() => {
            if (typeof handler === 'function') {
              return handler(event);
            }
  
            return handler.handle(event);
          })
          .catch((error) => {
            this.errors.push({
              eventName: event.name,
              eventId: event.eventId,
              message: error.message,
            });
          })
          .finally(() => {
            this.pending.delete(task);
          });
  
        this.pending.add(task);
      });
  
      return undefined;
    }
  
    async drain() {
      await Promise.allSettled([...this.pending]);
    }
  
    clear() {
      this.handlers.clear();
      this.pending.clear();
      this.errors = [];
    }
  }
  
  module.exports = InProcessEventBus;
