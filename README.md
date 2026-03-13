LibSpace - Library Management System API

Project Overview

LibSpace is a backend-based Library Management System developed using Node.js, Express.js, and MongoDB.
The main objective of this project is to manage library books and users efficiently through RESTful APIs.

This system allows users to register, login, and perform book management operations such as adding, viewing, updating, and deleting books.
The project also implements secure authentication using JSON Web Tokens (JWT) and password hashing using bcrypt to ensure user data security.

LibSpace demonstrates how a backend server communicates with a database and provides APIs for managing resources in a real-world application.

Features

- User Registration
- User Login Authentication
- Secure Password Encryption
- Add New Books
- View Available Books
- Update Book Details
- Delete Books
- Token-based Authentication using JWT

Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- Bcrypt

Project Structure

The project follows a modular structure where different components are organized into separate folders.

- models – Contains database schemas for users and books
- routes – Contains API routes for users and books
- middleware – Contains authentication middleware for verifying JWT tokens
- config – Contains database connection setup
- server.js – Main entry point of the application

API Endpoints

User Routes

- POST /users/register – Register a new user
- POST /users/login – Login user and generate token

Book Routes

- POST /books/add – Add a new book
- GET /books – Get all books
- PUT /books/update/:id – Update book details
- DELETE /books/delete/:id – Delete a book

Database

MongoDB is used as the database for storing user information and book details.
Mongoose is used as an Object Data Modeling (ODM) library to interact with the MongoDB database.

Conclusion

LibSpace is a simple and effective backend project that demonstrates the implementation of REST APIs, authentication, and database integration using Node.js technologies. This project helps in understanding how backend systems work in real-world applications.
