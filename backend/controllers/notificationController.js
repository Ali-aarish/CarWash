// Notification controller — Demo (in-memory sample data)

let notifications = [
  { id: 1, userId: 1, message: "You are the highest bidder on Nissan Patrol 2023 🔨", read: false },
  { id: 2, userId: 1, message: "Auction for Toyota Camry 2022 ends soon ⏰", read: false },
  { id: 3, userId: 2, message: "Your Hyundai Sonata 2021 listing is now live 🚗", read: true },
];

// GET /api/notifications
exports.getNotifications = (req, res) => {
  res.json(notifications);
};
