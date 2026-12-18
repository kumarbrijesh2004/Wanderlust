# Wanderlust

A full-stack accommodation booking web application inspired by Airbnb, built with Node.js, Express, MongoDB, EJS, Passport, Cloudinary, and Mapbox.

**Live Demo:** [wanderlust-r1k7.onrender.com](https://wanderlust-r1k7.onrender.com/)

---

## Overview

Wanderlust lets users browse and manage travel listings, leave star ratings and comments, and view each property's location on an interactive map. Listings can include uploaded images stored in Cloudinary, while location coordinates are resolved automatically through the Mapbox Geocoding API.

## Features

- **User Authentication & Authorization**
  - Sign up, log in, and log out using `passport-local` and `passport-local-mongoose`.
  - Session storage backed by MongoDB via `connect-mongo`.
  - Only a listing's owner can edit or delete it.
  - Only a review's author can delete that review.

- **Listings Management**
  - Create, view, edit, and delete property listings.
  - Server-side validation of listing data using Joi.
  - Automatic geocoding of listing locations with Mapbox.
  - Image uploads handled by Multer and persisted to Cloudinary.
  - Prices displayed in Indian Rupees (INR), with an option to toggle 18% GST visibility on the listings page.

- **Reviews & Ratings**
  - Authenticated users can post a 1–5 star rating and comment on listings.
  - Automatic rating inference from review comments when no star rating is manually selected.
  - Deleting a listing cascades and removes its associated reviews.

- **Interactive Maps**
  - Listing locations are displayed on a Mapbox GL JS map with a custom marker and popup.

- **Session Flash Messages**
  - Success and error feedback rendered through `connect-flash`.

## Tech Stack

| Category        | Technologies |
| --------------- | ------------ |
| Runtime         | Node.js      |
| Framework       | Express 5    |
| Database        | MongoDB, Mongoose |
| View Engine     | EJS, ejs-mate |
| Authentication  | Passport, passport-local, passport-local-mongoose |
| Sessions        | express-session, connect-mongo |
| Validation      | Joi |
| File Uploads    | Multer, multer-storage-cloudinary-v2, Cloudinary |
| Maps/Geocoding  | Mapbox SDK, Mapbox GL JS |
| Frontend        | Bootstrap 5, Font Awesome, custom CSS/JS |
| Config          | dotenv |

## Project Structure

```text
.
├── app.js                 # Application entry point and configuration
├── cloudConfig.js         # Cloudinary configuration and Multer storage
├── middleware.js          # Auth, ownership, and validation middleware
├── schema.js              # Joi schemas for listings and reviews
├── checkUser.js           # Utility script to inspect a demo user
├── controllers/
│   ├── listings.js        # Listing request handlers
│   ├── reviews.js         # Review request handlers
│   └── users.js           # User request handlers
├── init/
│   ├── index.js           # Database seeding script
│   └── data.js            # Sample listing data
├── models/
│   ├── listing.js         # Listing schema
│   ├── review.js          # Review schema
│   └── user.js            # User schema
├── routes/
│   ├── listing.js         # Listing routes
│   ├── review.js          # Review routes
│   └── user.js            # Auth routes
├── utils/
│   ├── ExpressError.js    # Custom error class
│   └── wrapAsync.js       # Async error wrapper
├── views/                 # EJS templates (layouts, includes, listings, users)
└── public/                # Static assets (CSS, JS)
```

## Prerequisites

- Node.js (v18 or later recommended)
- MongoDB database (local or MongoDB Atlas)
- Cloudinary account
- Mapbox account

## Environment Variables

Create a `.env` file in the project root with the following variables:

```env
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret

MAP_TOKEN=your_mapbox_access_token

MONGO_URL=your_mongodb_connection_string
SECRET=your_session_secret
```

> **Note:** `.env` is ignored by Git. Never commit real credentials.

## Installation

```bash
# 1. Clone the repository
git clone https://github.com/kumarbrijesh2004/Wanderlust.git
cd Wanderlust

# 2. Install dependencies
npm install

# 3. Configure environment variables
# Create a .env file as described above.

# 4. Seed the database with sample listings (optional)
node init/index.js

# 5. Start the application
npm start
```

The server runs on `http://localhost:8080`.

## Available Scripts

| Command            | Description |
| ------------------ | ----------- |
| `npm start`        | Starts the server with `node app.js` |
| `node init/index.js` | Seeds the database with sample listings and a demo user |

## API Routes

### Listings

| Method | Route | Description | Access |
| ------ | ----- | ----------- | ------ |
| GET    | `/listings` | View all listings | Public |
| GET    | `/listings/new` | Render new listing form | Logged in |
| POST   | `/listings` | Create a listing | Logged in |
| GET    | `/listings/:id` | View listing details | Public |
| GET    | `/listings/:id/edit` | Render edit form | Logged in, owner |
| PUT    | `/listings/:id` | Update a listing | Logged in, owner |
| DELETE | `/listings/:id` | Delete a listing | Logged in, owner |

### Reviews

| Method | Route | Description | Access |
| ------ | ----- | ----------- | ------ |
| POST   | `/listings/:id/reviews` | Add a review | Logged in |
| DELETE | `/listings/:id/reviews/:reviewId` | Delete a review | Logged in, author |

### Users

| Method | Route | Description |
| ------ | ----- | ----------- |
| GET    | `/signup` | Render signup form |
| POST   | `/signup` | Register a new user |
| GET    | `/login` | Render login form |
| POST   | `/login` | Authenticate a user |
| GET    | `/logout` | Log out the current user |

### Other

| Method | Route | Description |
| ------ | ----- | ----------- |
| GET    | `/config` | Returns the Mapbox token as JSON |

## Data Models

- **User** — `username`, `email`, and hashed password (via `passport-local-mongoose`).
- **Listing** — `title`, `description`, `image` (`url`, `filename`), `price`, `location`, `country`, `reviews`, `owner`, and `geometry` (GeoJSON Point).
- **Review** — `comment`, `rating` (1–5), `createdAt`, and `author`.

## License

This project is licensed under the ISC License.
