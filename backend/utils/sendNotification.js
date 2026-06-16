// sendNotification util — Demo
// Placeholder for push/SMS/email notifications.
// In the demo it just logs the message instead of sending anything.

function sendNotification(userId, message) {
  console.log(`🔔 (demo) Notify user ${userId}:`, message);
  // Real app: push to FCM / send SMS via provider here.
}

module.exports = sendNotification;
