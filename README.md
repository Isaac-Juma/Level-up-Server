# Dev Mood Server

This software is built # Dev Mood API
A RESTful backend service that helps users track daily habits, monitor mood patterns, and manage personal goals.
.

## Getting Started

To run it locally:

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   Create a `.env` file in the `Server` root folder and add your database URI and port.

3. **Start the server:**
   ```bash
   npm run dev
   ```

## Project Structure

```text
Server/
├── src/                    # Main source folder containing system files
│   ├── auth/               # Security and authentication logic
│   ├── config/             # Database configuration for the whole system
│   ├── controllers/        # Request handling and business logic
│   ├── middleware/         # Express middleware functions
│   ├── models/             # Database schemas and models
│   ├── routes/             # API endpoint definitions
│   └── server.js           # Main server entry point
├── .env                    # Environment variables (ignored by Git)
├── .gitignore              # Files and folders excluded from Git
├── package.json            # Project metadata and dependencies
├── package-lock.json       # Exact dependency version lockfile
└── README.md               # Project documentation
```


## API Endpoints

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user | No |
| `POST` | `/api/auth/login` | Log in and receive a token | No |
| `GET` | `/api/user-goals` | Get all goals for a user | Yes |
| `POST` | `/api/user-goals` | Create a new goal | Yes |
