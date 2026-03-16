# 🎓 Campus Hub — UAE Student Platform

> A full-stack web platform for students of **Université Abdelmalek Essaâdi** (ENSA · FST · FS · FPL · ENCG · FLSH)

Campus Hub is an academic community platform that allows students to share resources, find study partners, offer tutoring, get help with their final year projects (PFE), and post classified ads — all in one place.

---

## 📸 Features

| Module | Description |
|---|---|
| 🔐 **Authentication** | Register, login, profile management with role system (Student / Admin) |
| 📚 **Academic Resources** | Upload & download PDFs, DOCs, PPTs — browse by faculty, module, level, type |
| 🤝 **Study Partners** | Create a profile to find study partners by subject or faculty |
| 🎓 **Teach Me** | Students publish tutoring offers with price per hour and contact info |
| 💡 **PFE Help** | Post requests or offers for final year project development |
| 📌 **Classified Ads** | Room rentals, laptops, books, private tutoring — student marketplace |
| 💰 **Sponsored Ads** | Businesses (print shops, tutors...) can display sponsored ads |
| ⚙️ **Admin Panel** | Manage users, approve/reject resources, manage all posts and sponsored ads |

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| **Backend** | Node.js + Express.js |
| **Frontend** | EJS templating + HTML + CSS + Vanilla JS |
| **Database** | MySQL + Sequelize ORM |
| **Auth** | Session-based (express-session + bcryptjs) |
| **File Upload** | Multer |
| **Dev Server** | Nodemon |

---

## 📁 Project Structure

```
campus-hub/
├── config/
│   └── database.js          # Sequelize MySQL connection
├── database/
│   ├── migrate.js           # Creates all tables
│   └── seed.js              # Seeds sample data
├── public/
│   ├── css/main.css         # Main stylesheet
│   ├── js/main.js           # Client-side scripts
│   └── uploads/             # Uploaded files (gitignored)
│       ├── avatars/
│       ├── resources/
│       └── sponsored/
├── src/
│   ├── app.js               # Express server entry point
│   ├── controllers/
│   │   ├── AuthController.js
│   │   ├── HomeController.js
│   │   ├── ResourceController.js
│   │   ├── FeatureControllers.js    # Study partners, Teach Me, PFE, Classifieds
│   │   └── admin/
│   │       └── AdminController.js
│   ├── middleware/
│   │   ├── auth.js          # requireAuth, requireAdmin, guestOnly
│   │   └── upload.js        # Multer config
│   ├── models/
│   │   ├── User.js
│   │   ├── Resource.js
│   │   └── index.js         # All other models
│   └── routes/
│       └── index.js         # All routes
└── views/
    ├── layouts/
    ├── partials/            # navbar, footer, sidebar, flash
    ├── auth/                # login, register, profile
    ├── resources/
    ├── study-partners/
    ├── teaching-ads/
    ├── pfe-help/
    ├── classified-ads/
    └── admin/
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/campus-hub.git
cd campus-hub
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Open `.env` and fill in your values:

```env
PORT=3000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=3306
DB_NAME=campus_hub
DB_USER=root
DB_PASS=your_mysql_password

SESSION_SECRET=your_long_random_secret_key
```

### 4. Create the MySQL database

```sql
CREATE DATABASE IF NOT EXISTS campus_hub
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
```

### 5. Run migrations (creates all tables)

```bash
npm run db:migrate
```

### 6. Seed sample data (optional)

```bash
npm run db:seed
```

### 7. Start the development server

```bash
npm run dev
```

Open your browser at **http://localhost:3000**

---

## 👤 Default Accounts (after seeding)

| Role | Email | Password |
|---|---|---|
| Admin | `admin@campushub.ma` | `admin123` |
| Student | `yassine@ensa.ac.ma` | `password` |
| Student | `salma@fst.ac.ma` | `password` |
| Student | `hamza@fs.ac.ma` | `password` |

> ⚠️ Change these credentials immediately in a production environment.

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start server with nodemon (auto-restart) |
| `npm start` | Start server in production |
| `npm run db:migrate` | Create / sync all database tables |
| `npm run db:seed` | Insert sample data |
| `npm run db:fresh` | Drop all tables, recreate and seed |

---

## 🗄️ Database Tables

| Table | Description |
|---|---|
| `users` | Students and admins |
| `resources` | Academic files (exams, TDs, summaries...) |
| `study_partners` | Study partner profiles |
| `teaching_ads` | Tutoring offers |
| `pfe_help_posts` | PFE help requests and offers |
| `classified_ads` | Student marketplace listings |
| `comments` | Comments on resources and PFE posts |
| `sponsored_ads` | Business advertisements |
| `Sessions` | User session storage (auto-created) |

---

## 🔐 Routes Overview

| Method | Route | Access | Description |
|---|---|---|---|
| GET | `/` | Public | Homepage |
| GET | `/auth/register` | Guest only | Registration form |
| POST | `/auth/register` | Guest only | Create account |
| GET | `/auth/login` | Guest only | Login form |
| POST | `/auth/login` | Guest only | Authenticate |
| GET | `/auth/logout` | Auth | Logout |
| GET | `/dashboard` | Auth | User dashboard |
| GET | `/profile` | Auth | Edit profile |
| GET | `/resources` | Public | Browse resources |
| POST | `/resources` | Auth | Upload a resource |
| GET | `/resources/:id/download` | Public | Download file |
| GET | `/study-partners` | Public | Browse partners |
| GET | `/teach-me` | Public | Browse tutors |
| GET | `/pfe-help` | Public | Browse PFE posts |
| GET | `/classified-ads` | Public | Browse ads |
| GET | `/admin` | Admin | Admin dashboard |
| GET | `/admin/users` | Admin | Manage users |
| GET | `/admin/resources` | Admin | Approve resources |
| GET | `/admin/posts` | Admin | Manage all posts |
| GET | `/admin/sponsored-ads` | Admin | Manage sponsored ads |

---

## 🚀 Production Deployment

1. Set `NODE_ENV=production` in your `.env`
2. Set a strong `SESSION_SECRET`
3. Use a process manager like **PM2**:

```bash
npm install -g pm2
pm2 start src/app.js --name "campus-hub"
pm2 save
pm2 startup
```

4. Use **Nginx** as a reverse proxy pointing to `localhost:3000`
5. Enable HTTPS with **Let's Encrypt / Certbot**

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add: your feature description"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 👨‍💻 Author

Built for **Université Abdelmalek Essaâdi** — Tétouan, Morocco 🇲🇦

> Campus Hub — Connecting UAE students, one resource at a time.