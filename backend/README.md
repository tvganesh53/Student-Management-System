
# Student Management REST API

## Project Overview
A RESTful API developed using Node.js, Express.js and MySQL to manage student records. It supports creating, retrieving, updating and deleting student information.

## Technologies Used
- Node.js
- Express.js
- MySQL
- MySQL2
- Postman
- Express Validator
- Helmet
- CORS
- Express Rate Limit

## Features
- Create student records
- Retrieve all students
- Retrieve students by ID
- Update student information
- Delete student records
- Input validation
- Centralized error handling
- MySQL database connectivity
- Security middleware
- API rate limiting
- Database health check

## Project Structure

Student-Management-API/
- config/
- controllers/
- middleware/
- routes/
- .env
- .gitignore
- package.json
- package-lock.json
- server.js
- README.md

## Installation

1. Clone the repository.
2. Navigate into the project folder.
3. Install dependencies:

   npm install

4. Create a MySQL database and students table.
5. Configure your database credentials in `.env`.
6. Start the server:

   npm start

Server runs at:

http://localhost:5000

## Environment Variables

Configure these in your `.env` file:

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=student_management
PORT=5000

Use your actual database configuration.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Home route |
| GET | /api/health | Database health check |
| POST | /api/students | Create student |
| GET | /api/students | Get all students |
| GET | /api/students/:id | Get student by ID |
| PUT | /api/students/:id | Update student |
| DELETE | /api/students/:id | Delete student |

## Testing

All API endpoints can be tested using Postman.

## Security
- Helmet security headers
- CORS configuration
- Request rate limiting
- Input validation

## Author
Student Developer

## License
ISC
