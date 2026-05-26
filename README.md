# LevelUp Backend

A RESTful API backend for the LevelUp CS Placement Learning Platform.

## Tech Stack

- **Node.js** + **Express** — server and routing
- **MongoDB** + **Mongoose** — database
- **JWT** — authentication
- **bcryptjs** — password hashing
- **Socket.io** — real-time messaging (coming soon)

## Getting Started

### Prerequisites
- Node.js (LTS)
- MongoDB Atlas account

### Installation

```bash
git clone https://github.com/prabhat243/levelup-backend.git
cd levelup-backend
npm install
```

### Environment Variables

Create a `.env` file in the root:




MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000



### Run the server

```bash
# Development
npm run dev

# Production
npm start
```

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Login and get JWT token |

### Streak
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/streak/ping` | Update daily streak |
| GET | `/api/streak/me` | Get current streak info |

### Level
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/level/levelup` | Level up the current user |
| GET | `/api/level/me` | Get current level |

## Project Structure



levelup-backend/
├── config/
│   └── db.js
├── models/
│   └── User.js
├── routes/
│   ├── auth.js
│   ├── streak.js
│   └── level.js
├── middleware/
│   └── authMiddleware.js
├── .env
└── server.js




## License

MIT
