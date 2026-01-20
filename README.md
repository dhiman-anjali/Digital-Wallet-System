# Digital Wallet System

A full-stack digital wallet application with a Node.js/Express backend and a React frontend. This project demonstrates wallet operations (add money, transfer money) with idempotency and MongoDB transaction support.

---

## Table of Contents
- [Features](#features)
- [Architecture](#architecture)
- [Backend Setup](#backend-setup)
- [Frontend Setup](#frontend-setup)
- [API Endpoints](#api-endpoints)
- [Project Structure](#project-structure)
- [Notes](#notes)
- [License](#license)

---

## Features
- Add money to a user's wallet
- Transfer money between users
- Idempotency support for safe retries
- MongoDB transaction support
- User-friendly React interface

---

## Architecture
- **Backend:** Node.js, Express, MongoDB (Mongoose)
- **Frontend:** React, Axios, crypto-js

---

## Backend Setup

1. **Navigate to Backend directory:**
	 ```bash
	 cd Backend
	 ```
2. **Install dependencies:**
	 ```bash
	 npm install
	 ```
3. **Configure environment:**
	 Create a `.env` file with:
	 ```env
	 MONGODB_URI=mongodb://127.0.0.1:27017/wallet
	 ```
4. **Start MongoDB** (locally or update URI for remote)
5. **Run the server:**
	 ```bash
	 npm start
	 ```
	 The server runs at `http://localhost:3000` by default.

---

## Frontend Setup

1. **Navigate to Frontend directory:**
	 ```bash
	 cd Frontend
	 ```
2. **Install dependencies:**
	 ```bash
	 npm install
	 ```
3. **Run the app:**
	 ```bash
	 npm start
	 ```
	 The app will be available at `http://localhost:3000` by default.

4. **Build for production:**
	 ```bash
	 npm run build
	 ```

---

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
- **Response:** 201 Created with transaction details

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
- **Response:** 201 Created with transaction details

---

## Project Structure
```
Backend/
	src/
		config/
		handlers/
		middlewares/
		models/
		routes/
			api/
		schemas/
		services/
		server.js
	package.json
	.env
Frontend/
	src/
		api/
		components/
		constants/
		hooks/
		pages/
		utils/
		App.jsx
		index.js
		main.jsx
	package.json
```

---

## Notes
- Ensure the `x-idempotency-key` header is unique for each request to prevent duplicate transactions.
- The project does not include authentication or user management.
- Error handling and logging are basic; extend as needed for production use.

---

## License
MIT