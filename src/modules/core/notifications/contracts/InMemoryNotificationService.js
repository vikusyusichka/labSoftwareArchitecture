class InMemoryNotificationService {
    constructor(options = {}) {
      this.delayMs = options.delayMs || 0;
      this.shouldFail = options.shouldFail || false;
      this.failNextCall = false;
      this.sent = [];
      this.processedKeys = new Set();
    }
  
    setDelay(delayMs) {
      this.delayMs = delayMs;
    }
  
    setFailureMode(shouldFail) {
      this.shouldFail = shouldFail;
    }
  
    failOnce() {
      this.failNextCall = true;
    }
  
    async sendTutorNotification(message) {
      if (!message || !message.tutorId || !message.type) {
        throw new Error('Invalid notification message');
      }
  
      const idempotencyKey = message.idempotencyKey
        || `${message.type}:${message.tutorId}:${message.entityId || Date.now()}`;
  
      if (this.processedKeys.has(idempotencyKey)) {
        return {
          status: 'duplicate',
          idempotencyKey,
        };
      }
  
      if (this.delayMs > 0) {
        await new Promise((resolve) => {
          setTimeout(resolve, this.delayMs);
        });
      }
  
      if (this.shouldFail || this.failNextCall) {
        this.failNextCall = false;
        throw new Error('Notification component failed');
      }
  
      const notification = Object.freeze({
        id: this.sent.length + 1,
        tutorId: Number(message.tutorId),
        type: message.type,
        title: message.title,
        body: message.body,
        data: message.data || {},
        idempotencyKey,
        createdAt: new Date().toISOString(),
      });
  
      this.sent.push(notification);
      this.processedKeys.add(idempotencyKey);
  
      return {
        status: 'sent',
        id: notification.id,
        idempotencyKey,
      };
    }
  
    listByTutorId(tutorId) {
      return this.sent.filter((notification) => notification.tutorId === Number(tutorId));
    }
  
    clear() {
      this.sent = [];
      this.processedKeys.clear();
      this.failNextCall = false;
    }
  }
  
  module.exports = InMemoryNotificationService;
