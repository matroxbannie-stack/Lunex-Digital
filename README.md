# 🚀 Lunex Digital — MERN Stack Agency Website

A full-stack, industry-level portfolio website for **Lunex Digital**, a full-stack web development agency. Built with the **MERN stack** (MongoDB, Express, React, Node.js) featuring premium animations, a fully responsive design, and a complete **admin panel** to manage projects, bookings, and reviews dynamically.

---

## ✨ Features

### 🌐 Public Website
- **Home** — Animated hero banner with particle background, typing animation, tech marquee, stats counter, services preview, process timeline, testimonials & CTA
- **About** — Company story, mission/vision/values, and the two founders (**CH Hassan** & **Muhammad Subhan**)
- **Services** — All services + full tech stack (MERN, Next.js, Vue, Angular, TypeScript, .NET, WordPress, Node)
- **Projects** — Dynamic portfolio with category filters (managed from admin)
- **Reviews** — Customer testimonials + a public review submission form
- **Book Now** — Detailed project-inquiry form so customers can request a website
- Smooth scroll & text animations (Framer Motion) on every page
- 100% mobile responsive
- Premium dark UI with violet/cyan gradient theme

### 👤 User Accounts (Authentication)
- **Sign up** with email verification (6-digit OTP)
- **Login** with email & password
- **Forgot / Reset password** via OTP
- **Login with Google** (OAuth)
- User **dashboard** (`/profile`)
- All auth pages have premium animations & a split-screen design
- 📄 **Full setup steps (Gmail + Google) → see [`AUTH-SETUP.md`](./AUTH-SETUP.md)**

### 🔐 Admin Panel (`/admin`)
- Secure JWT-based login
- **Dashboard** overview with live stats
- **Projects** — Add / Edit / Delete projects (with image, tech tags, live & GitHub links)
- **Bookings** — View all project inquiries, update status, reply via email, delete
- **Reviews** — Approve / unpublish / delete customer reviews before they go public

---

## 🛠️ Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | React 18, Vite, Tailwind CSS, Framer Motion, React Router, Axios, Lucide Icons |
| **Backend** | Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs |
| **Tooling** | Vite, Nodemon, dotenv |

---

## 📁 Project Structure

```
lunex-digital/
├── backend/
│   ├── config/db.js            # MongoDB connection
│   ├── models/                 # User, Project, Review, Booking schemas
│   ├── controllers/            # Business logic
│   ├── routes/                 # API routes
│   ├── middleware/             # Auth + error handling
│   ├── seed/seedAdmin.js       # Creates default admin + sample data
│   ├── server.js               # Entry point
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── components/          # Navbar, Footer, cards, animations, etc.
    │   ├── pages/              # Home, About, Services, Projects, Reviews, BookNow
    │   │   └── admin/          # Login + Dashboard (Projects/Bookings/Reviews)
    │   ├── context/AuthContext.jsx
    │   ├── api/axios.js
    │   └── data/siteData.js    # Static content (services, founders, etc.)
    └── .env.example
```

---

## ⚙️ Setup & Installation

### Prerequisites
- **Node.js** v18+ → https://nodejs.org
- **MongoDB** — either:
  - Local: install MongoDB Community → https://www.mongodb.com/try/download/community
  - OR Cloud (recommended, free): **MongoDB Atlas** → https://www.mongodb.com/atlas

---

### 1️⃣ Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create your .env file from the example
cp .env.example .env
```

Now open `backend/.env` and fill in your values:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/lunex_digital   # or your Atlas URI
JWT_SECRET=some_long_random_secret_here
ADMIN_EMAIL=admin@lunexdigital.com
ADMIN_PASSWORD=Admin@12345
CLIENT_URL=http://localhost:5173
```

Seed the database (creates the admin account + sample projects/reviews):

```bash
npm run seed
```

Start the backend:

```bash
npm run dev      # development (auto-reload)
# or
npm start        # production
```

✅ Backend runs at **http://localhost:5000**

---

### 2️⃣ Frontend Setup

Open a **new terminal**:

```bash
cd frontend

# Install dependencies
npm install

# Create .env from example
cp .env.example .env
```

`frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

✅ Website runs at **http://localhost:5173**

---

## 🔑 Admin Access

After seeding, log in at **http://localhost:5173/admin/login**

| Field | Default Value |
|-------|--------------|
| Email | `admin@lunexdigital.com` |
| Password | `Admin@12345` |

> ⚠️ **Change these** in `backend/.env` before deploying. Re-run `npm run seed` only creates the admin if one doesn't already exist.

---

## 🌍 API Endpoints

### Public
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/projects` | Get all projects |
| `GET` | `/api/reviews` | Get approved reviews |
| `POST` | `/api/reviews` | Submit a review |
| `POST` | `/api/bookings` | Submit a project inquiry |

### Admin (require `Authorization: Bearer <token>`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/login` | Admin login |
| `POST/PUT/DELETE` | `/api/projects/:id` | Manage projects |
| `GET` | `/api/bookings` | View all bookings |
| `PUT/DELETE` | `/api/bookings/:id` | Update / delete booking |
| `GET` | `/api/reviews/all` | View all reviews |
| `PUT` | `/api/reviews/:id/approve` | Approve / toggle review |
| `DELETE` | `/api/reviews/:id` | Delete review |

---

## 🚀 Deployment Tips

- **Frontend** → Vercel / Netlify (`npm run build` → deploy the `dist/` folder). Set `VITE_API_URL` to your live backend URL.
- **Backend** → Render / Railway / Cyclic. Add all `.env` variables in the host's dashboard.
- **Database** → MongoDB Atlas (free tier works great).
- Update `CLIENT_URL` in backend `.env` to your deployed frontend URL for CORS.

---

## 🎨 Customization

- **Colors / theme** → `frontend/tailwind.config.js`
- **Services, founders, stats, tech stack** → `frontend/src/data/siteData.js`
- **Contact details** (email / phone / location) → search for `hello@lunexdigital.com` in `Footer.jsx` & `BookNow.jsx`
- **Logo** → `frontend/src/components/Logo.jsx`

---

## 👥 Founders

- **CH Hassan** — Co-Founder & CEO
- **Muhammad Subhan** — Co-Founder & CTO

---

Built with ♥ for **Lunex Digital**.
