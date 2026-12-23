# E-Commerce Backend API

A RESTful backend API for an e-commerce platform built with Node.js, Express, and MongoDB. It handles core backend operations including user authentication, media/image uploads via Cloudinary, database modeling with Mongoose, and clean MVC-inspired routing.

## Features

- **User Authentication & Security**: Registration and login flows with password hashing (`bcrypt`) and custom authentication middleware.
- **Media Management**: Cloud-based image and asset upload integration using **Cloudinary**.
- **Clean MVC Architecture**: Organized folder structure separating routes, controllers, models, middleware, config, and helpers.
- **Database Integration**: Connected to MongoDB using Mongoose schemas.
- **Standardized Responses**: Consistent JSON response formatting via reusable helper functions for easy frontend integration.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose)
- **Authentication / Security**: bcrypt
- **Cloud Storage**: Cloudinary
- **Dev Tools**: Nodemon, Postman

## Project Structure

```text
e-commerce-backend/
├── assets/             # Static assets
├── config/             # Database and third-party configurations (MongoDB, Cloudinary)
├── controller/         # Request handling and business logic
├── helpers/            # Reusable utility functions (e.g., response formatters)
├── middleware/         # Custom middlewares (auth, validation, error handling)
├── models/             # MongoDB Mongoose schemas
├── routes/             # API route definitions
├── .gitignore
├── index.js            # Application entry point
├── package.json        # Project dependencies and scripts
├── package-lock.json
└── testCloudinary.js   # Script to test Cloudinary connection
```

## Prerequisites

Before running this project locally, make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) (included with Node.js)
- [MongoDB](https://www.mongodb.com/) (local instance or a MongoDB Atlas account)
- [Cloudinary](https://cloudinary.com/) account (for media uploads)

## Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/RAMADAN975/e-commerce-backend.git
   cd e-commerce-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create a `.env` file in the root directory and add the following variables with your own credentials:
   ```env
   PORT=3000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

4. **Test Cloudinary configuration (optional)**
   ```bash
   node testCloudinary.js
   ```

5. **Run the server**
   - Production mode:
     ```bash
     npm start
     ```
   - Development mode (with auto-reload using Nodemon):
     ```bash
     npx nodemon index.js
     ```
