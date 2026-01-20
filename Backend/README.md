# Digital Wallet System Backend

A Node.js backend for a digital wallet system, built with Express and MongoDB (Mongoose).

## Features
- Add money to a user's wallet
- Transfer money between users
- Idempotency support for safe retries
- MongoDB transaction support

## Prerequisites
- Node.js (v18+ recommended)
- MongoDB (local or remote)

## Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd Backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Variables**
   Create a `.env` file in the root directory and add:
   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/wallet
   ```
   Adjust the URI as needed for your MongoDB setup.

4. **Start MongoDB**
   Ensure MongoDB is running locally or update the URI for a remote instance.

5. **Start the server**
   ```bash
   npm start
   ```
   The server will run on `http://localhost:3000` by default.

## API Endpoints

### Add Money
- **POST** `/wallet/add-money`
- **Headers:**
  - `Content-Type: application/json`
  - `x-idempotency-key: <unique-key>`
- **Body:**
  ```json
  {
    "userId": "user123",
    "amount": 100
  }
  ```
- **Response:**
  - 201 Created with transaction details

### Transfer Money
- **POST** `/wallet/transfer-money`
- **Headers:**
  - `Content-Type: application/json`
  - `x-idempotency-key: <unique-key>`
- **Body:**
  ```json
  {
    "fromUser": "user123",
    "toUser": "user456",
    "amount": 50
  }
  ```
- **Response:**
  - 201 Created with transaction details

## Project Structure
```
Backend/
├── src/
│   ├── config/
│   │   └── mongodb-connection.js
│   ├── handlers/
│   │   └── wallet-handler.js
│   ├── middlewares/
│   │   └── error-middleware.js
│   ├── models/
│   │   ├── Transaction.js
│   │   └── Wallet.js
│   ├── routes/
│   │   ├── api/
│   │   │   └── wallet-routes.js
│   │   └── routes.js
│   ├── schemas/
│   │   ├── transaction.js
│   │   └── wallet.js
│   └── services/
│       └── wallet-service.js
│   └── server.js
├── package.json
└── .env
```

## Notes
- Ensure the `x-idempotency-key` header is unique for each request to prevent duplicate transactions.
- The project currently does not include authentication or user management.
- Error handling and logging are basic; extend as needed for production use.

## License
MIT
