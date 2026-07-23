# TechnoKart

TechnoKart is a full-stack rental and marketplace platform built with **Next.js** on the frontend and **Node.js / Express** on the backend. It lets users list, rent, and manage products, chat with other users in real time, and get smart recommendations powered by AI.

## Features

- User authentication (signup/login)
- Product listings and marketplace browsing
- Rental management with due-date reminders
- Real-time messaging using Socket.io
- AI-powered recommendations (via Groq API)
- Email notifications

## Tech Stack

**Frontend:** Next.js, React, Tailwind CSS
**Backend:** Node.js, Express, MongoDB
**Realtime:** Socket.io
**AI:** Groq SDK

## Getting Started

### Backend

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/` with the following variables:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GROQ_API_KEY=your_groq_api_key
EMAIL_USER=your_email
EMAIL_PASS=your_email_password
```

Run the backend server:

```bash
npm start
```

### Frontend

```bash
cd frontend
npm install
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load fonts.

## Project Structure

```
TechnoKart/
├── backend/
│   ├── config/         # DB and Groq client config
│   ├── controllers/     # Route logic
│   ├── cron/            # Scheduled jobs (rental reminders)
│   ├── middleware/       # Auth middleware
│   ├── models/           # Mongoose models
│   ├── routes/           # API routes
│   ├── services/         # Email service, etc.
│   └── server.js
└── frontend/
    ├── app/               # Next.js app router pages
    ├── components/        # Reusable UI components
    ├── context/            # Auth context
    └── lib/                 # API service helpers
```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

## Deployment

The frontend can be deployed easily on [Vercel](https://vercel.com/new), the platform from the creators of Next.js. The backend can be deployed on any Node-hosting service (Render, Railway, etc.) with MongoDB Atlas as the database.

## Contributing

Contributions, issues, and feature requests are welcome. Feel free to check the [issues page](https://github.com/Bhoomikesharwani/Technokart/issues).

## License

This project is licensed under the MIT License.
