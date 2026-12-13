# 🎟️ Eventora — Discover Events. Create Memories.

<p align="center">
  <strong>A modern MERN-stack event discovery and management platform.</strong>
  <br/>
  Discover events, manage your activities, connect with communities, and explore smarter event experiences.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React"/>
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js"/>
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express"/>
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB"/>
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS"/>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Socket.IO-010101?style=for-the-badge&logo=socketdotio&logoColor=white" alt="Socket.IO"/>
  <img src="https://img.shields.io/badge/Google_Gemini-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white" alt="Gemini"/>
  <img src="https://img.shields.io/badge/Cloudinary-3448C5?style=for-the-badge&logo=cloudinary&logoColor=white" alt="Cloudinary"/>
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite"/>
</p>

---

## ✨ Overview

**Eventora** is a full-stack event discovery and management application built using the MERN stack.

It provides a centralized platform where users can explore events, manage their event activities, save their favorite events, and experience smarter event discovery through AI-powered functionality.

The application combines a modern React frontend with a RESTful Express backend, MongoDB data storage, cloud-based image management, and real-time communication.

### 🎯 Why Eventora?

- Discover events through an intuitive interface.
- Organize and manage event-related activities.
- Save interesting events for later.
- Receive real-time activity updates.
- Use AI-powered event summarization.
- Experience a responsive and modern interface.

---

## 🚀 Features

### 🔐 Authentication & Authorization
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Secure HttpOnly cookie handling.
- Role-based access for users and administrators.

### 🎪 Event Management
- Create and manage events.
- Store event information in MongoDB.
- Upload and manage event images.
- Cloud-based image storage using Cloudinary.
- Organize event discovery and management workflows.

### 🔎 Event Discovery
- Explore available events.
- Browse event information.
- View event details.
- Discover events through a dedicated exploration interface.

### ❤️ Favorites & My Events
- Save favorite events.
- Access personal event-related activities.
- Manage events from dedicated pages.

### 🤖 AI Event Summarizer
- Gemini API integration.
- AI-powered event-related responses and summarization.
- Dedicated AI Summarizer interface.

### 🔔 Real-Time Notifications
- Socket.IO integration.
- Authenticated socket connections.
- Real-time activity updates.
- Activity feed and notification panel.

### 🛠️ Additional Capabilities
- Centralized application logging using Winston.
- API rate limiting for AI endpoints.
- Modular backend architecture.
- REST API development.
- Automated route testing using Jest.

---

## 🧰 Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React, Vite |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui, Base UI Nova |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt, HttpOnly Cookies |
| Real-Time Communication | Socket.IO |
| AI Integration | Google Gemini API |
| Image Storage | Cloudinary |
| Logging | Winston |
| API Testing | Jest |
| Version Control | Git, GitHub |
| Deployment | Vercel, Render |

---

## 🏗️ Application Architecture

Eventora follows a client-server architecture.

```mermaid
flowchart TD
    A[User] --> B[React + Vite Frontend]
    B --> C[Express REST API]
    B <--> D[Socket.IO Connection]
    C --> E[JWT Authentication]
    C --> F[MongoDB Atlas]
    C --> G[Cloudinary]
    C --> H[Google Gemini API]
    D --> I[Real-Time Activity Updates]
    E --> C
    F --> C
    G --> C
    H --> C
```

### Architecture Overview

1. **Frontend:** React handles the user interface and communicates with the backend.
2. **Backend:** Express provides REST API endpoints and application logic.
3. **Database:** MongoDB stores user, event, and activity-related information.
4. **Authentication:** JWT and secure cookies support authenticated requests.
5. **Cloud Storage:** Cloudinary handles event image storage.
6. **AI Integration:** Gemini powers AI-related functionality.
7. **Real-Time Layer:** Socket.IO enables live communication and activity updates.

---

## 📂 Project Structure

The project is organized into separate frontend and backend applications.

```text
Eventora/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── tests/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

*Note: Update this tree to match the exact folder and file names in your repository.*

---

## ⚙️ Getting Started

Follow these steps to run Eventora locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- [npm](https://www.npmjs.com/)
- [MongoDB Atlas](https://www.mongodb.com/atlas) account or a local MongoDB instance.
- [Cloudinary](https://cloudinary.com/) account.
- [Google AI Studio](https://aistudio.google.com/) API key.

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/Eventora.git
```

```bash
cd Eventora
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173

GEMINI_API_KEY=your_gemini_api_key

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Make sure the variable names match those used by your backend configuration.

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file in the frontend directory.

```env
VITE_API_URL=http://localhost:5000
```

If your frontend uses a separate Socket.IO URL variable, configure it according to your frontend code.

Start the frontend:

```bash
npm run dev
```

### 4. Open the Application

```text
Frontend: http://localhost:5173
Backend:  http://localhost:5000
```

Your local Eventora application should now be running.

---

## 🌐 Application Routes

| Route | Description |
|---|---|
| `/` | Public landing page |
| `/login` | User login |
| `/register` | User registration |
| `/signup` | Signup page |
| `/dashboard` | User dashboard |
| `/explore` | Discover events |
| `/my-events` | Personal events |
| `/favorites` | Saved events |
| `/settings` | User settings |
| `/ai-summarizer` | AI-powered summarizer |

---

## 🧪 Testing

Eventora uses Jest for backend route testing.

Run your configured test command from the backend directory.

```bash
npm test
```

For environments where tests need to run sequentially:

```bash
npx jest --runInBand
```

---

## ☁️ Deployment

The planned deployment architecture uses:

| Service | Purpose |
|---|---|
| Vercel | Frontend hosting |
| Render | Backend hosting |
| MongoDB Atlas | Cloud database |
| Cloudinary | Image storage |

### Deployment Configuration

**Frontend – Vercel**
- Configure the frontend root directory.
- Add the required Vite environment variables.
- Deploy the React application.

**Backend – Render**
- Configure the backend root directory.
- Add backend environment variables.
- Set the production frontend origin in `CLIENT_URL`.
- Deploy the Express server.

**Important:** Never expose API keys, database credentials, JWT secrets, or Cloudinary secrets in your GitHub repository.

---

## 🔒 Environment Variables & Security

For security:

- Never commit `.env` files.
- Keep API keys private.
- Use strong JWT secrets.
- Validate incoming API requests.
- Use secure cookie settings in production.
- Restrict CORS to trusted frontend origins.
- Apply rate limiting to sensitive endpoints.

Add environment files to `.gitignore`:

```gitignore
node_modules/
.env
.env.*
!.env.example
dist/
coverage/
```

---

## 📸 Screenshots

Screenshots of the application will be added here.

| Landing Page | Explore Events |
|---|---|
| Add landing page screenshot | Add explore page screenshot |

| Dashboard | AI Summarizer |
|---|---|
| Add dashboard screenshot | Add AI summarizer screenshot |

---

## 🛣️ Future Improvements

Potential improvements for future releases:

- Advanced event search and filtering.
- Event registration and booking workflows.
- Calendar integration.
- Personalized event recommendations.
- Enhanced admin analytics.
- Email notifications.
- Improved accessibility and performance.
- Expanded automated test coverage.

---

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome!

1. Fork the repository.
2. Create a feature branch.

```bash
git checkout -b feature/your-feature-name
```

3. Commit your changes.

```bash
git commit -m "feat: add your feature"
```

4. Push your branch.

```bash
git push origin feature/your-feature-name
```

5. Open a Pull Request.

---

## 👨‍💻 Author

**Jai Harsan S**

B.Tech – Computer Science and Business Systems  
Sri Eshwar College of Engineering

- GitHub: [@JaiHarsan](https://github.com/JaiHarsan)
- LinkedIn: [Jai Harsan](https://www.linkedin.com/in/jai-harsan-s/)

---

## 📄 License

This project is open for learning and collaboration. Add a `LICENSE` file to specify the terms under which others may use, modify, and distribute this project.

---

<p align="center">
  <strong>Built with ❤️ and a passion for creating better event experiences.</strong>
  <br/>
  ⭐ If you find Eventora interesting, consider giving the repository a star!
</p>
