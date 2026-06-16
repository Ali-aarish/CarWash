# Backend ⚙️

The **server** that powers the apps. It stores the data and runs the business
logic. Both the Customer App and Admin Panel talk to this backend.

## What the backend handles
- User accounts and login (buyers, sellers, dealers, admins)
- Vehicle listings
- Live auctions and bidding (real time)
- Inspections
- Dealer management
- Transactions and payments
- Notifications

## Folders
```
backend/
├── routes/       → The API endpoints (URLs the apps call)
├── controllers/  → Logic that runs for each request
├── models/       → Database structure (what data looks like)
├── middleware/   → Checks that run between request and response (e.g. auth)
├── config/       → Settings (database, keys, environment)
└── utils/        → Helper functions used in many places
```

## Suggested Tech
- Node.js + Express
- MongoDB / PostgreSQL
- WebSocket / Socket.IO (for live bidding)
