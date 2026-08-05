# BookVault - Personal Book Management Platform

BookVault is a full-stack Book Management Platform that enables users to organize their personal reading library, discover books from a global catalog, and track their reading progress through a modern and responsive interface.

The application is built using **Next.js**, **Express.js**, **MongoDB Atlas**, and **TypeScript**, following a modular full-stack architecture with secure JWT-based authentication.

---

## Live Demo

**Frontend:** https://bookvault-1-9szv.onrender.com/

**Backend API:** https://bookvault-1s4i.onrender.com

---

## Features

### Authentication

- Secure JWT-based authentication
- User Registration and Login
- HTTP-only Cookie Sessions
- Protected API Routes

### Personal Library

- Add books manually
- Add books from the global catalog
- Edit book details and reading status
- Delete books
- Prevent duplicate entries
- Search books by title or author
- Filter books by reading status

### Discover

- Browse a global book catalog
- Search books by title, author, or tags
- Pagination support

### Dashboard

- Reading statistics overview
- Total Books
- Completed Books
- Currently Reading
- Want to Read

### User Experience

- Responsive design
- Mobile navigation drawer
- Dark and Light themes
- Toast notifications
- Loading skeletons
- Form validation

---

## Technology Stack

### Frontend

- Next.js
- TypeScript
- Tailwind CSS
- shadcn/ui
- React Hook Form
- Zod
- Axios

### Backend

- Express.js
- TypeScript
- MongoDB Atlas
- Mongoose
- JSON Web Tokens (JWT)
- Cookie Parser

---

## Project Structure

```text
BookVault
│
├── client
│   ├── src
│   ├── public
│   └── ...
│
├── server
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── services
│   └── ...
│
└── README.md
```

---

## Getting Started

### Clone the Repository

```bash
git clone https://github.com/Shree0906/BookVault.git
```

### Install Dependencies

Client

```bash
cd client
npm install
```

Server

```bash
cd server
npm install
```

---

## Environment Variables

### Server (.env)

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:3000
```

### Client (.env.local)

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

---

## Running the Application

Backend

```bash
npm run dev
```

Frontend

```bash
npm run dev
```

---

## Screenshots

### Login

![Login](./screenshots/login.png)

---

### Dashboard

![Dashboard](./screenshots/dashboard.png)

---

### My Library

![Library](./screenshots/library.png)

---

### Discover

![Discover](./screenshots/discover.png)

---

### Mobile View

![Mobile](./screenshots/mobile.png)

---

## Future Improvements

- Goodreads API integration
- AI-powered book recommendations
- Reading goals and streak tracking
- Ratings and reviews
- Reading analytics
- Personalized reading insights

---

## Author

**Shree Jadhav**

GitHub: https://github.com/Shree0906
