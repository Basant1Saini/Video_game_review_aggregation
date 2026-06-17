# Video Game Review Aggregation

A full-stack MERN application that aggregates video game reviews from multiple sources, allowing users to browse, search, and submit game reviews.

---

## Tech Stack

- **MongoDB** – Database (via Mongoose ODM)
- **Express.js** – Backend REST API (v4+)
- **React** – Frontend UI (v18+ with Vite)
- **Node.js** – Runtime (v18+)

---

## Project Structure

```
Video_game_review_aggregation/
├── client/                     # React frontend (Vite)
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/         # Reusable UI components
│   │   │   ├── Navbar.jsx
│   │   │   ├── GameCard.jsx
│   │   │   ├── ReviewCard.jsx
│   │   │   └── StarRating.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── GameDetail.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Profile.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── hooks/
│   │   │   └── useFetch.js
│   │   ├── services/
│   │   │   └── api.js          # Axios instance & API calls
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── server/                     # Express backend
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── gameController.js
│   │   └── reviewController.js
│   ├── middleware/
│   │   └── authMiddleware.js   # JWT verification
│   ├── models/
│   │   ├── User.js
│   │   ├── Game.js
│   │   └── Review.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── gameRoutes.js
│   │   └── reviewRoutes.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## Features

### Core Features
- Browse and search video games by title, genre, or platform
- View aggregated review scores (user + critic)
- Submit, edit, and delete personal reviews with star ratings
- User authentication (register/login) using JWT

### Bonus Features
- Pagination for game listings
- Filter games by genre and platform
- Sort reviews by date or rating
- User profile page with submitted reviews

---

## Data Models

### User
```js
{
  username: String,       // unique
  email: String,          // unique
  password: String,       // bcrypt hashed
  createdAt: Date
}
```

### Game
```js
{
  title: String,
  genre: [String],
  platform: [String],
  releaseDate: Date,
  description: String,
  coverImage: String,     // URL
  averageScore: Number,   // auto-calculated
  reviewCount: Number
}
```

### Review
```js
{
  game: ObjectId,         // ref: Game
  user: ObjectId,         // ref: User
  score: Number,          // 1–10
  body: String,
  createdAt: Date,
  updatedAt: Date
}
```

---

## API Endpoints

### Auth
| Method | Endpoint             | Description          | Auth Required |
|--------|----------------------|----------------------|---------------|
| POST   | /api/auth/register   | Register new user    | No            |
| POST   | /api/auth/login      | Login & get JWT      | No            |

### Games
| Method | Endpoint             | Description          | Auth Required |
|--------|----------------------|----------------------|---------------|
| GET    | /api/games           | Get all games        | No            |
| GET    | /api/games/:id       | Get single game      | No            |
| POST   | /api/games           | Add a game           | Yes (Admin)   |
| PUT    | /api/games/:id       | Update a game        | Yes (Admin)   |
| DELETE | /api/games/:id       | Delete a game        | Yes (Admin)   |

### Reviews
| Method | Endpoint                        | Description           | Auth Required |
|--------|---------------------------------|-----------------------|---------------|
| GET    | /api/games/:id/reviews          | Get reviews for game  | No            |
| POST   | /api/games/:id/reviews          | Add a review          | Yes           |
| PUT    | /api/games/:id/reviews/:reviewId | Update a review      | Yes (Owner)   |
| DELETE | /api/games/:id/reviews/:reviewId | Delete a review      | Yes (Owner)   |

---

## Environment Variables

Create `server/.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/game_reviews
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
```

---

## Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)

### Install & Run

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install

# Run backend (from /server)
npm run dev

# Run frontend (from /client)
npm run dev
```

Backend runs on `http://localhost:5000`  
Frontend runs on `http://localhost:5173`

---

## Key Dependencies

### Backend (`server/package.json`)
| Package       | Purpose                        |
|---------------|--------------------------------|
| express       | Web framework                  |
| mongoose      | MongoDB ODM                    |
| bcryptjs      | Password hashing               |
| jsonwebtoken  | JWT auth                       |
| dotenv        | Environment variables          |
| cors          | Cross-origin requests          |
| express-validator | Input validation           |

### Frontend (`client/package.json`)
| Package         | Purpose                      |
|-----------------|------------------------------|
| react           | UI library                   |
| react-router-dom v6 | Client-side routing      |
| axios           | HTTP requests                |
| react-query v5  | Server state management      |

---

## Development Phases

### Phase 1 – Backend Setup
- [x] Initialize Express server
- [x] Connect to MongoDB
- [x] Create User, Game, Review models
- [x] Implement auth routes (register/login with JWT)
- [x] Implement game and review CRUD routes
- [x] Add auth middleware for protected routes

### Phase 2 – Frontend Setup
- [x] Initialize React app with Vite
- [x] Set up React Router v6
- [x] Create AuthContext for global auth state
- [x] Build Home, GameDetail, Login, Register pages
- [x] Connect to backend via Axios

### Phase 3 – Core Features
- [x] Game listing with search and filter
- [x] Review submission and display
- [x] Aggregated score calculation
- [x] User profile page

### Phase 4 – Polish
- [x] Pagination
- [x] Error handling & loading states
- [x] Responsive design
- [x] Input validation (client + server side)

---

## License

MIT
