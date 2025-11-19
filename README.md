# Blog Everyday

Blog Everyday is a full-stack, multi-user blogging platform that allows users to create, read, and manage blog posts. It features a role-based access control system with three distinct roles: reader, author, and admin.

## Getting Started

These instructions will get you a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

* Node.js
* npm
* PostgreSQL

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/your-username/blog-everyday.git
    cd blog-everyday
    ```

2.  **Set up the server:**

    *   Navigate to the `server` directory:

        ```bash
        cd server
        ```

    *   Install the dependencies:

        ```bash
        npm install
        ```

    *   Create a `.env` file and add the following environment variables:

        ```env
        PORT=3000
        DB_USER=your_db_user
        DB_HOST=your_db_host
        DB_DATABASE=your_db_name
        DB_PASSWORD=your_db_password
        DB_PORT=your_db_port
        JWT_SECRET=your_jwt_secret
        CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
        CLOUDINARY_API_KEY=your_cloudinary_api_key
        CLOUDINARY_API_SECRET=your_cloudinary_api_secret
        ```

    *   Initialize the database tables:

        ```bash
        node initTables.js
        ```

    *   Start the server:

        ```bash
        npm run dev
        ```

3.  **Set up the client:**

    *   Navigate to the `client` directory:

        ```bash
        cd ../client
        ```

    *   Install the dependencies:

        ```bash
        npm install
        ```

    *   Create a `.env` file and add the following environment variable:

        ```env
        VITE_API_URL=http://localhost:3000
        ```

    *   Start the client:

        ```bash
        npm run dev
        ```

## Project Structure

.
├── client/ # Frontend React application
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── store/
│   │   ├── styles/
│   │   └── utils/
│   └── ...
└── server/ # Backend Node.js/Express application
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    └── ...

## Technologies Used

### Backend

*   **Node.js:** JavaScript runtime environment
*   **Express:** Web framework for Node.js
*   **PostgreSQL:** Relational database
*   **pg:** PostgreSQL client for Node.js
*   **bcrypt:** Library for hashing passwords
*   **jsonwebtoken:** Library for creating JSON Web Tokens
*   **multer:** Middleware for handling `multipart/form-data`
*   **Cloudinary:** Cloud-based image and video management

### Frontend

*   **React:** JavaScript library for building user interfaces
*   **Vite:** Build tool for modern web projects
*   **Redux Toolkit:** State management library
*   **React Router:** Declarative routing for React
*   **Ant Design:** UI design language and React UI library
*   **Axios:** Promise-based HTTP client
*   **CKEditor 5:** Rich text editor

## API Documentation

The backend provides a RESTful API for interacting with the application.

### Authentication

*   `POST /api/auth/register`: Register a new user.
*   `POST /api/auth/login`: Log in a user.

### Users

*   `GET /api/user/profile`: Get the profile of the currently authenticated user.
*   `PUT /api/user/profile`: Update the profile of the currently authenticated user.
*   `GET /api/admin/users`: Get a list of all users (admin only).
*   `PUT /api/admin/users/:userId/role`: Update the role of a user (admin only).

### Posts

*   `POST /api/posts/create`: Create a new post.
*   `GET /api/posts`: Get a list of all posts.
*   `GET /api/posts/public`: Get a list of all public posts.
*   `GET /api/posts/:slug`: Get a single post by its slug.
*   `PUT /api/posts/:postId`: Update a post.
*   `DELETE /api/posts/:postId`: Delete a post.
*   `POST /api/posts/:postId/like`: Like or unlike a post.

### Comments

*   `POST /api/posts/comments`: Create a new comment.
*   `GET /api/posts/:postId/comments`: Get all comments for a post.
*   `PUT /api/posts/comments/:commentId`: Update a comment.
*   `DELETE /api/posts/comments/:commentId`: Delete a comment.
*   `POST /api/posts/comments/:commentId/like`: Like or unlike a comment.
