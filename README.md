# Campus Lost and Found Portal

## Project Overview
The Campus Lost and Found Portal is a full-stack web application that helps students report items they have lost or found on campus. Students can submit item reports, browse and filter reported items, view complete item details, update an item's status when claimed or returned, and delete reports.

## Technology Stack
- **Frontend:** React.js (Vite), HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **API Communication:** Fetch API
- **Version Control:** Git and GitHub

## Features

### 1. Dashboard
- Displays total item reports, lost items, found items, open reports, and returned items.
- Shows recently reported items.

### 2. Report Item
- Submit lost or found item reports.
- Fields: item name, description, report type (`Lost` / `Found`), category (`Electronics`, `ID Card`, `Books`, `Bags`, `Accessories`, `Other`), location, report date, student name, roll number, and contact email.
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
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ItemForm.jsx
│   │   │   ├── ItemList.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ReportItem.jsx
│   │   │   ├── BrowseItems.jsx
│   │   │   └── ItemDetails.jsx
│   │   ├── services/
│   │   │   ├── item.service.js
│   │   │   └── dashboard.service.js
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
│   │   └── db.js
│   ├── models/
│   │   └── Item.js
│   ├── controllers/
│   │   ├── item.controller.js
│   │   └── dashboard.controller.js
│   ├── routes/
│   │   ├── item.routes.js
│   │   └── dashboard.routes.js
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
- **Timestamps:** `createdAt` and `updatedAt` are managed automatically via Mongoose `{ timestamps: true }`.

### Item Schema Fields
| Field | Type | Constraints |
|---|---|---|
| `itemName` | String | Required, trimmed |
| `description` | String | Required, trimmed |
| `reportType` | String | Required, enum: `Lost`, `Found` |
| `category` | String | Required, enum: `Electronics`, `ID Card`, `Books`, `Bags`, `Accessories`, `Other` |
| `location` | String | Required, trimmed |
| `reportDate` | Date | Required |
| `studentName` | String | Required, trimmed |
| `rollNumber` | String | Required, trimmed |
| `contactEmail` | String | Required, valid email, lowercase |
| `status` | String | Enum: `Open`, `Claimed`, `Returned`, default: `Open` |

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/items` | Create a lost/found item report |
| `GET` | `/api/items` | Get all item reports (supports optional `search`, `reportType`, `category` query params) |
| `GET` | `/api/items/:id` | Get item report details |
| `PUT` | `/api/items/:id` | Update item details or status |
| `DELETE` | `/api/items/:id` | Delete an item report |
| `GET` | `/api/dashboard` | Get dashboard statistics |

## Setup and Execution Instructions

### Prerequisites
- Node.js and npm
- MongoDB (local installation or MongoDB Atlas)

### 1. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file based on `.env.example`:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/CampusLostFoundDB
```

Start the backend server:
```bash
npm run dev
# or for production:
npm start
```

The backend runs at `http://localhost:5000`.

### 2. Frontend Setup
Open a new terminal:
```bash
cd frontend
npm install
```

Optional: create a `.env` file based on `.env.example`:
```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend dev server:
```bash
npm run dev
```

Build for production:
```bash
npm run build
```

## GitHub Submission Checklist
- Do **not** commit `node_modules/`, `.env`, or database credentials.
- Confirm both `frontend/` and `backend/` folders and root `README.md` are pushed to `fsd3-mt2`.
- Verify your name and roll number appear in the footer of all frontend pages (`frontend/src/App.jsx`).
