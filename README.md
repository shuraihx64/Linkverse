# 🌐 Linkverse

<h3 align="center">Connect. Share. Discover.</h3>

<p align="center">
  A modern full-stack social media platform designed to bring people together through meaningful connections, shared content, and social interactions.
</p>

<p align="center">
  <a href="https://github.com/shuraihx64/Linkverse">
    <img src="https://img.shields.io/badge/Project-Linkverse-6366F1?style=for-the-badge&logo=github&logoColor=white" alt="Linkverse" />
  </a>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
</p>

<p align="center">
  <a href="#-overview">Overview</a> •
  <a href="#-features">Features</a> •
  <a href="#-tech-stack">Tech Stack</a> •
  <a href="#-installation">Installation</a> •
  <a href="#-api-reference">API Reference</a>
</p>

---

## 📖 Overview

**Linkverse** is a full-stack social media application built using the MERN stack. It provides an interactive environment where users can create accounts, build their profiles, connect with other users, publish posts, and engage with shared content.

The application follows a client-server architecture, combining a responsive React frontend with a RESTful API powered by Node.js and Express. MongoDB provides persistent data storage, while Cloudinary handles media uploads and Resend powers email verification.

### ✨ What Linkverse Offers

- 🔐 Secure account registration and authentication.
- 👤 Personalized user profiles.
- 📝 Content creation with media uploads.
- ❤️ Post likes and comments.
- 🤝 Following and discovering users.
- 🔔 Notifications for social interactions.
- ☁️ Cloud-based media management.

---

## 🚀 Features

### 🔐 Authentication & Account Security

- User registration with username, full name, email, and password.
- Email verification through verification links.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- HTTP-only authentication cookies.
- Protected API endpoints.
- Persistent authentication through cookie-based sessions.
- Account login and logout.

### 📝 Posts & Content Sharing

- Create posts with media attachments.
- Display posts from other users.
- Like and unlike posts.
- Add comments to posts.
- View post comments.
- Delete posts.
- Associate posts with their respective authors.

### 👥 User Connections

- Follow and unfollow users.
- View user profiles.
- Discover suggested users.
- View profile information and user posts.
- Display follower-related information.

### 👤 Profile Management

- View personalized user profiles.
- Update profile information.
- Upload profile pictures.
- Upload cover images.
- Display user information and published content.

### 🔔 Notifications

- Dedicated notifications functionality.
- Fetch user notifications.
- Display notification details.
- Delete notifications.

### ☁️ Media Management

- Cloudinary integration for cloud-based media storage.
- Multer middleware for handling multipart file uploads.
- Support for post media, profile pictures, and cover images.
- Stream-based upload handling.

---

## 🛠️ Tech Stack

Linkverse uses modern JavaScript technologies across its frontend and backend.

### Frontend

| Technology | Purpose |
|---|---|
| ⚛️ React 19 | Component-based user interface |
| ⚡ Vite 7 | Development server and build tooling |
| 🧭 React Router 7 | Client-side routing |
| 🎨 Tailwind CSS 4 | Utility-first styling |
| 🌼 DaisyUI 5 | UI components |
| 🔄 TanStack Query 5 | Server-state management |
| 🎬 GSAP | Animations |
| 🎯 React Icons | Icon library |
| 🔔 React Hot Toast | Toast notifications |
| 📅 date-fns | Date formatting and manipulation |

### Backend

| Technology | Purpose |
|---|---|
| 🟢 Node.js | JavaScript runtime |
| 🚂 Express 5 | REST API framework |
| 🍃 MongoDB | NoSQL database |
| 🦫 Mongoose 8 | MongoDB object modeling |
| 🔑 JSON Web Token | Authentication tokens |
| 🔒 bcryptjs | Password hashing |
| 🍪 Cookie Parser | Cookie handling |
| 🌐 CORS | Cross-origin resource sharing |
| 📦 Multer | File upload middleware |
| ☁️ Cloudinary | Cloud media storage |
| 📧 Resend | Transactional email delivery |
| 📋 Morgan | HTTP request logging |
| 🔧 Nodemon | Backend development workflow |

---

## 🏗️ Project Architecture

Linkverse follows a separated frontend and backend architecture.

```text
                   LINKVERSE
                       │
          ┌────────────┴────────────┐
          │                         │
     FRONTEND                    BACKEND
          │                         │
    React + Vite              Node.js + Express
          │                         │
    React Router              REST API Routes
          │                         │
    TanStack Query             Controllers
          │                         │
          └────────── HTTP ─────────┘
                                    │
                      ┌─────────────┼─────────────┐
                      │             │             │
                   MongoDB      Cloudinary      Resend
                      │             │             │
                   Database      Media          Email
                                Storage       Verification
```

### 📂 Project Structure

```text
Linkverse/
│
├── backend/
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── user.controller.js
│   │   ├── post.controller.js
│   │   └── notification.controller.js
│   │
│   ├── db/
│   │   └── connectDB.js
│   │
│   ├── middleware/
│   │   └── protectRoute.js
│   │
│   ├── models/
│   │   ├── user.model.js
│   │   ├── post.model.js
│   │   ├── notification.model.js
│   │   └── verifyToken.model.js
│   │
│   ├── routes/
│   │   ├── auth.route.js
│   │   ├── user.route.js
│   │   ├── post.route.js
│   │   └── notification.route.js
│   │
│   ├── utils/
│   │   ├── generateToken.js
│   │   ├── sendMail.js
│   │   ├── multer.js
│   │   ├── errorHandler.js
│   │   └── morgan.js
│   │
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   │
│   ├── src/
│   │   ├── components/
│   │   ├── contexts/
│   │   ├── pages/
│   │   ├── routers/
│   │   ├── utils/
│   │   └── ...
│   │
│   ├── index.html
│   └── package.json
│
├── .gitignore
├── package.json
└── README.md
```

---

## ⚙️ Installation

Follow these steps to set up Linkverse on your local machine.

### 📋 Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (LTS recommended)
- [npm](https://www.npmjs.com/)
- [MongoDB Atlas](https://www.mongodb.com/atlas) or a local MongoDB instance
- [Cloudinary](https://cloudinary.com/) account
- [Resend](https://resend.com/) account

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/shuraihx64/Linkverse.git

cd Linkverse
```

### 2️⃣ Configure Environment Variables

Create a `.env` file in the project root directory.

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGO_URL=your_mongodb_connection_string

# Authentication
JWT_SECRET=your_jwt_secret
COOKIE_SECRET=your_cookie_secret

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Email Configuration (Resend)
EMAIL=your_verified_sender_email
EMAIL_PASS=your_resend_api_key
```

**Environment variable descriptions**

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `NODE_ENV` | Application environment |
| `MONGO_URL` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign JWT tokens |
| `COOKIE_SECRET` | Secret used for signed cookies |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary account name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |
| `EMAIL` | Verified sender email address |
| `EMAIL_PASS` | Resend API key |

**Important:**
- Replace every placeholder with your actual credentials.
- Use a verified sender address in Resend.
- Generate strong, unique authentication secrets.
- Keep `.env` out of version control.
- The backend loads this file from the project root.

### 3️⃣ Install Dependencies

Install backend dependencies:

```bash
cd backend
npm install
```

Install frontend dependencies:

```bash
cd ../frontend
npm install
```

### 4️⃣ Start the Backend

Open a terminal:

```bash
cd backend
npm run dev
```

The backend uses Nodemon during development.

Default local API address:

```text
http://localhost:5000
```

### 5️⃣ Start the Frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

Vite will start the frontend development server.

Open:

```text
http://localhost:5173
```

### 6️⃣ Configure the Backend URL

Open:

```text
frontend/src/utils/backendUrl.js
```

Set the backend URL to your local development server:

```javascript
const backendUrl = "http://localhost:5000";

export default backendUrl;
```

The committed configuration currently points to the deployed Render backend.

---

## 📜 Available Scripts

### Root Directory

| Command | Description |
|---|---|
| `npm start` | Starts the backend server |
| `npm run build` | Installs project dependencies and builds the frontend |

### Backend

Run these commands inside `backend/`.

| Command | Description |
|---|---|
| `npm start` | Starts the Express server |
| `npm run dev` | Starts the development server with Nodemon |

### Frontend

Run these commands inside `frontend/`.

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Generates an optimized production build |
| `npm run preview` | Previews the production build |
| `npm run lint` | Runs ESLint |

---

## 🔌 API Reference

The backend provides RESTful API endpoints for authentication, user management, posts, and notifications.

**Base URL (local development):**

```text
http://localhost:5000
```

### 🔐 Authentication API

Base route: `/auth`

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/auth/signup` | Register a new user |
| `POST` | `/auth/signup/send-verify-email` | Send verification email |
| `GET` | `/auth/signup/:username/verify-email/:tokenString` | Verify email address |
| `GET` | `/auth/signup/verify/:userId` | Verify account status |
| `POST` | `/auth/login` | Authenticate a user |
| `POST` | `/auth/logout` | Log out the current user |
| `GET` | `/auth/user` | Get authenticated user information |

### 👥 User API

Base route: `/user`

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/user/:username` | Retrieve a user profile |
| `POST` | `/user/follow/:username` | Follow or unfollow a user |
| `GET` | `/user/suggested` | Retrieve suggested users |
| `PATCH` | `/user/:username/update-profile` | Update profile information |

### 📝 Posts API

Base route: `/user/:username/posts`

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/user/:username/posts/create` | Create a post |
| `DELETE` | `/user/:username/posts/delete/:postId` | Delete a post |
| `POST` | `/user/:username/posts/like/:postId` | Like or unlike a post |
| `GET` | `/user/:username/posts/comment/:postId` | Retrieve post comments |
| `POST` | `/user/:username/posts/comment/:postId` | Add a comment |

### 🔔 Notifications API

Base route: `/notifications`

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/notifications/fetch` | Fetch notifications |
| `DELETE` | `/notifications/delete` | Delete a notification |

**Authentication:** Protected endpoints require the authenticated user's cookie credentials. Requests from the frontend must support credentials.

---

## 🔒 Authentication Flow

Linkverse uses JWT-based authentication with HTTP-only cookies.

```text
             User Registration
                    │
                    ▼
             Create Account
                    │
                    ▼
             Send Verification
                  Email
                    │
                    ▼
            Verify Email Link
                    │
                    ▼
             Account Verified
                    │
                    ▼
                Login
                    │
                    ▼
            Validate Credentials
                    │
                    ▼
             Generate JWT
                    │
                    ▼
          Set HTTP-only Cookie
                    │
                    ▼
            Access Protected
                 Routes
```

### Security Implementation

- Passwords are hashed using bcryptjs.
- JWT tokens are signed using a server-side secret.
- Authentication cookies use HTTP-only and signed-cookie settings.
- Protected routes use authentication middleware.
- Email verification uses time-limited JWT verification tokens.

---

## ☁️ Third-Party Integrations

| Service | Integration | Purpose |
|---|---|---|
| [MongoDB Atlas](https://www.mongodb.com/atlas) | Database | Persistent application data |
| [Cloudinary](https://cloudinary.com/) | Media API | Image and media storage |
| [Resend](https://resend.com/) | Email API | Account verification emails |
| [Render](https://render.com/) | Backend hosting | Deployed backend service |

---

## 🚀 Production Deployment

Linkverse supports serving the frontend and backend through a single production deployment.

The Express server is configured to serve the compiled frontend from:

```text
frontend/dist
```

When `NODE_ENV=production`, the backend serves the static frontend files and routes application requests to the frontend entry point.

### Production Setup

1. Configure all required environment variables.
2. Configure MongoDB Atlas access and database connectivity.
3. Configure Cloudinary credentials.
4. Configure the Resend sender email and API key.
5. Set `NODE_ENV=production`.
6. Build the frontend.
7. Start the backend server.

Build from the project root:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

The project also supports separate frontend and backend hosting. Configure the frontend backend URL to point to the deployed API and configure CORS for the frontend origin when using separate domains.

---

## 🧑‍💻 Development

Contributions and improvements are welcome!

### Contribution Guidelines

1. Fork the repository.
2. Create a feature branch.

```bash
git checkout -b feature/your-feature-name
```

3. Implement your changes.
4. Commit your changes.

```bash
git add .
git commit -m "feat: add your feature"
```

5. Push your branch.

```bash
git push origin feature/your-feature-name
```

6. Open a Pull Request.

---

## 🗺️ Future Improvements

Potential areas for further development include:

- 💬 Real-time messaging and conversations.
- 🔴 Real-time notification delivery.
- 🔍 Advanced search and content discovery.
- 🏷️ Hashtags and topic-based feeds.
- 🔖 Save and bookmark posts.
- 📱 Improved responsive and mobile experiences.
- 🛡️ Reporting and moderation tools.

---

## 📄 License

This project is licensed under the **ISC License**.

See the repository's license configuration for further information.

---

## 👨‍💻 Author

**Shuraih**

- GitHub: [@shuraihx64](https://github.com/shuraihx64)
- Project: [Linkverse](https://github.com/shuraihx64/Linkverse)

---

<p align="center">
  <strong>🌐 Linkverse</strong>
  <br />
  Connect. Share. Discover.
  <br /><br />
  If you like this project, consider giving it a ⭐ on GitHub!
</p>
