class NotificationEventSubscriber {
    constructor({ eventBus, notificationService }) {
      this.eventBus = eventBus;
      this.notificationService = notificationService;
      this.isRegistered = false;
    }
  
    register() {
      if (this.isRegistered) {
        return;
      }
  
      this.eventBus.subscribe('StudentCreated', async (event) => {
        await this.notificationService.sendTutorNotification({
          tutorId: event.tutorId,
          type: 'STUDENT_CREATED',
          title: 'New student added',
          body: `Student "${event.fullName}" was added for subject "${event.subject}".`,
          entityId: event.studentId,
          idempotencyKey: event.eventId,
          data: {
            studentId: event.studentId,
            fullName: event.fullName,
            subject: event.subject,
            email: event.email,
            occurredAt: event.occurredAt,
          },
        });
      });
  
      this.isRegistered = true;
    }
  }
  
  module.exports = NotificationEventSubscriber;
