# Habit Tracker API

This project is a learning exercise focused on implementing **REST API design best practices**. The goal is to build a production-ready API following industry standards and conventions.

## Project Overview

A RESTful API for tracking habits, built with Node.js, Express, TypeScript, and PostgreSQL. This project serves as a practical implementation of REST API best practices.

## REST API Best Practices Implemented

### 1. **RESTful Resource Naming**
- Use nouns (not verbs) for resource endpoints: `/api/users`, `/api/habits`, `/api/auth`
- Resources are clearly identifiable and follow a consistent naming convention
- Endpoints represent resources, not actions

### 2. **HTTP Methods for Actions**
- **GET**: Retrieve resources (`GET /api/habits`, `GET /api/habits/:id`)
- **POST**: Create new resources (`POST /api/habits`)
- **PUT**: Update entire resources (`PUT /api/users/:id`)
- **DELETE**: Remove resources (`DELETE /api/habits/:id`)
- Use appropriate HTTP methods that match the operation semantics

### 3. **HTTP Status Codes**
- **200 OK**: Successful GET, PUT requests
- **201 Created**: Successful POST requests
- **400 Bad Request**: Validation errors, malformed requests
- **401 Unauthorized**: Authentication required
- **404 Not Found**: Resource not found
- **409 Conflict**: Resource conflicts (e.g., duplicate email)
- **500 Internal Server Error**: Server errors

### 4. **API Versioning**
- Use `/api/` prefix to namespace API endpoints
- Separates API routes from other application routes
- Prepares for future versioning (e.g., `/api/v1/`, `/api/v2/`)

### 5. **Request/Response Validation**
- **Zod schemas** for runtime validation of request bodies, params, and query strings
- Type-safe validation with detailed error messages
- Prevents invalid data from reaching business logic
- Consistent error response format for validation failures

### 6. **Security Best Practices**
- **Helmet.js**: Sets security HTTP headers to protect against common vulnerabilities
- **CORS**: Configured for cross-origin resource sharing
- **Password Hashing**: bcrypt for secure password storage
- **JWT Authentication**: Token-based authentication using the `jose` library
- Environment variables for sensitive configuration

### 7. **Structured Error Responses**
- Consistent error response format across all endpoints
- Detailed validation error messages with field-level feedback
- Clear error messages for debugging and client handling

### 8. **Logging and Monitoring**
- **Morgan**: HTTP request logging middleware
- Conditional logging (skipped in test environment)
- Health check endpoint (`/health`) for service monitoring

### 9. **Environment Configuration**
- Environment variable validation using Zod
- Separate configurations for development, test, and production
- Type-safe environment variable access
- Fail-fast on invalid configuration

### 10. **Database Best Practices**
- **Drizzle ORM**: Type-safe database queries and migrations
- Proper schema definitions with relationships
- Foreign key constraints and cascading deletes
- UUID primary keys for better security and scalability
- Timestamps for audit trails (`createdAt`, `updatedAt`)

### 11. **Type Safety**
- **TypeScript**: Full type safety across the application
- Type inference from database schemas
- Type-safe request/response handling
- Compile-time error detection

### 12. **Code Organization**
- **Route Separation**: Routes organized by resource (`authRoutes`, `userRoutes`, `habitRoutes`)
- **Middleware Pattern**: Reusable validation middleware
- **Separation of Concerns**: Clear separation between routes, middleware, and database logic
- Modular architecture for maintainability

### 13. **Request Body Parsing**
- JSON body parsing with `express.json()`
- URL-encoded body parsing with `express.urlencoded()`
- Proper content-type handling

### 14. **Testing Infrastructure**
- **Vitest**: Modern testing framework
- Test coverage reporting
- Supertest for API endpoint testing
- Separate test environment configuration

### 15. **API Documentation**
- Comprehensive API documentation (see `API_DOCS.md`)
- Example requests and responses
- Error response documentation
- cURL examples for testing

### 16. **Resource Relationships**
- Proper database relationships (one-to-many, many-to-many)
- Foreign key constraints for data integrity
- Cascade deletes for referential integrity

### 17. **Nested Resources**
- Support for nested resource endpoints (e.g., `/habits/:id/complete`)
- Logical grouping of related operations

### 18. **Content Negotiation**
- JSON as the primary content type
- Consistent response format across all endpoints

## Technology Stack

- **Runtime**: Node.js
- **Framework**: Express.js v5
- **Language**: TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Validation**: Zod
- **Security**: Helmet, bcrypt, JWT (jose)
- **Logging**: Morgan
- **Testing**: Vitest, Supertest

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- PostgreSQL database
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   Update `.env` with your database credentials and JWT secret.

4. Run database migrations:
   ```bash
   npm run db:migrate
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

The API will be available at `http://localhost:3000`

## Project Structure

```
src/
├── db/
│   ├── connection.ts    # Database connection
│   └── schema.ts        # Database schemas
├── middleware/
│   └── validation.ts    # Request validation middleware
├── routes/
│   ├── authRoutes.ts    # Authentication routes
│   ├── habitRoutes.ts   # Habit management routes
│   └── userRoutes.ts    # User management routes
├── server.ts            # Express app configuration
└── index.ts             # Application entry point
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Habits
- `GET /api/habits` - Get all habits
- `GET /api/habits/:id` - Get habit by ID
- `POST /api/habits` - Create a new habit
- `DELETE /api/habits/:id` - Delete a habit
- `POST /api/habits/:id/complete` - Mark habit as complete

### Health Check
- `GET /health` - Service health status

For detailed API documentation, see [API_DOCS.md](./API_DOCS.md)

## Testing

Run tests:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

Run tests with coverage:
```bash
npm run test:coverage
```

## License

ISC
