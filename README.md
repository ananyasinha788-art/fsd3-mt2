# Campus Lost and Found Portal

A full-stack web application that helps students report, search, and manage lost and found items on campus.

## Live Demo

- **Frontend:** https://campus-lostfound-frontend.onrender.com
- **Backend API:** https://campus-lostfound-backend-i5t7.onrender.com

## Project Overview

The Campus Lost and Found Portal helps students report items they have lost or found on campus. Students can submit item reports, browse and filter reported items, view complete item details, update an item's status when claimed or returned, and delete reports.

## Technology Stack

- **Frontend:** React.js (Vite), HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **API Communication:** Fetch API
- **Version Control:** Git and GitHub
- **Deployment:** Render

## Features

### 1. Dashboard

- Displays total item reports, lost items, found items, open reports, and returned items.
- Shows recently reported items.

### 2. Report Item

- Submit lost or found item reports.
- Fields include item name, description, report type, category, location, report date, student name, roll number, and contact email.
- Every new report automatically starts with status `Open`.

### 3. Browse Items

- Displays all reported items.
- Search items by item name.
- Filter reports by report type (`Lost` or `Found`).
- Filter reports by category.
- Delete an item report.

### 4. Item Details

- Displays complete item information.
- Update item status to `Claimed` or `Returned`.
- Delete an item report.

## Project Folder Structure

```text
fsd3-mt2/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

## Database Configuration

- **Database Name:** `CampusLostFoundDB`
- **Collection Name:** `items`
- **Timestamps:** `createdAt` and `updatedAt` are managed automatically using Mongoose `{ timestamps: true }`.

### Item Schema Fields

| Field        | Type   | Constraints               |
| ------------ | ------ | ------------------------- |
| itemName     | String | Required, trimmed         |
| description  | String | Required, trimmed         |
| reportType   | String | Lost / Found              |
| category     | String | Required, enum            |
| location     | String | Required, trimmed         |
| reportDate   | Date   | Required                  |
| studentName  | String | Required, trimmed         |
| rollNumber   | String | Required, trimmed         |
| contactEmail | String | Required, valid email     |
| status       | String | Open / Claimed / Returned |

## API Endpoints

| Method | Endpoint         | Description                     |
| ------ | ---------------- | ------------------------------- |
| POST   | `/api/items`     | Create a lost/found item report |
| GET    | `/api/items`     | Get all item reports            |
| GET    | `/api/items/:id` | Get item report details         |
| PUT    | `/api/items/:id` | Update item details or status   |
| DELETE | `/api/items/:id` | Delete an item report           |
| GET    | `/api/dashboard` | Get dashboard statistics        |

## Setup and Execution Instructions

### Prerequisites

- Node.js and npm
- MongoDB (local installation or MongoDB Atlas)

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

For production:

```bash
npm start
```

Backend runs at `http://localhost:5000`.

### 2. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## Deployment

The application is deployed using **Render**.

- Frontend: https://campus-lostfound-frontend.onrender.com
- Backend: https://campus-lostfound-backend-i5t7.onrender.com

## GitHub Submission Checklist

- Do not commit `node_modules/`, `.env`, or database credentials.
- Ensure both `frontend/` and `backend/` folders are pushed to GitHub.
- Include the root `README.md`.
- Verify that your name and roll number appear in the footer of all frontend pages (`frontend/src/App.jsx`).

---

**Campus Lost and Found Portal**  
_Making lost items easier to find and return._
