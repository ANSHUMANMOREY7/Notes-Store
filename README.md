# Notes Store

A full-stack academic resource platform developed as an MCA minor project to simplify access to study materials.

## Overview

Notes Store brings academic resources together in one place, allowing students to find PDF notes by semester, subject and unit instead of searching across multiple sources. Approved faculty members can manage the resources through a dedicated dashboard.

## Live Website

- **Frontend:** [Notes Store](https://notes-store-ghrce.netlify.app/)
- **Backend:** Hosted on Render

## Features

### Student Portal

-   Browse notes by semester, subject and unit.
-   Access question banks and PDF study materials.
-   View and download PDFs.
-   Responsive interface for desktop and mobile devices.

### Faculty Portal

-   Registration restricted to approved email addresses.
-   OTP verification and JWT-based authentication.
-   Upload and delete study materials.
-   PDF validation with a 10 MB upload limit.
-   View resource and storage statistics.

### Super Admin

-   Authorize faculty email addresses and manage access.

### User Experience

-   Shared UI components and animated Lucide icons.
-   Responsive navigation, loading states and toast notifications.
-   About Us and Contact Us pages.

## Screenshots

### Desktop Interface

| Homepage | Quick Semester Access |
|---|---|
| ![Homepage](screenshots/homepage.png) | ![Semester Access](screenshots/homepage-semester-access.png) |

| Student Portal | Faculty Login |
|---|---|
| ![Student Portal](screenshots/student-portal.png) | ![Faculty Login](screenshots/faculty-login.png) |

| Super Admin Dashboard | Upload Notes |
|---|---|
| ![Admin Dashboard](screenshots/admin-dashboard.png) | ![Upload Notes](screenshots/upload-notes.png) |

| Manage Notes | Platform Analytics |
|---|---|
| ![Manage Notes](screenshots/manage-notes.png) | ![Analytics](screenshots/platform-analytics.png) |

### Mobile Interface

| Homepage | Semester Access | Student Portal |
|---|---|---|
| ![Mobile Homepage](screenshots/mobile-homepage.jpg) | ![Mobile Semester Access](screenshots/mobile-semester-access.jpg) | ![Mobile Student Portal](screenshots/mobile-student-portal.jpg) |

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, Tailwind CSS, React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| File Storage | Cloudinary |
| Authentication | JWT, OTP Verification |
| Email Service | Brevo |
| UI and Notifications | Lucide React, React Hot Toast |
| Contact Form | EmailJS |
| Deployment | Netlify, Render |

## System Architecture

``` mermaid
flowchart TD
    A[Students and Faculty] --> B[React Frontend]
    B --> C[Express REST API]
    C --> D[(MongoDB Atlas)]
    C --> E[Cloudinary PDF Storage]
```

MongoDB stores note metadata and account information, while Cloudinary stores PDF files.

## Project Structure

``` text
Notes-Store/
├── client/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── App.jsx
│       └── index.css
└── server/
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── scripts/
    └── server.js
```

## Installation and Setup

### Prerequisites

- Node.js 22.12+ or 24 LTS
- npm
- Git
- MongoDB Atlas account
- Cloudinary account

### 1. Clone the Repository

```bash
git clone https://github.com/ANSHUMANMOREY7/Notes-Store.git
cd Notes-Store
```

### 2. Backend Setup

```bash
cd server
npm install
npm run dev
```

Configure the backend environment variables before starting the server.

### 3. Frontend Setup

Open a separate terminal from the project root:

```bash
cd client
npm install
npm run dev
```

### 4. Production Build

```bash
cd client
npm run build
```

### 5. Code Quality Check

```bash
cd client
npm run lint
```

## Environment Configuration

The application requires environment variables for database
connectivity, cloud storage, authentication and email services.

Configure separate `.env` files inside the client and server
directories.

Sensitive credentials must not be committed to version control.

## Future Enhancements

-   Android application using Capacitor.
-   Further improvements based on student and faculty feedback.

## Developer

**Anshuman Morey**

Master of Computer Applications (MCA)

Developed as an academic project.
