// Notification model — Demo
// Example shape of a user notification.

const NotificationSchema = {
  id: "Number — unique id",
  userId: "Number — user the notification is for",
  message: "String — notification text",
  read: "Boolean — whether the user has seen it",
};

module.exports = NotificationSchema;
