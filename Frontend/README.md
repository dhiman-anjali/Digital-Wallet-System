# Digital Wallet System - Frontend

This is the frontend for the Digital Wallet System, built with React.

## Features
- User-friendly interface for wallet operations
- Integration with backend APIs
- Secure handling of wallet data
- Uses `crypto-js` for cryptographic operations

## Getting Started

### Prerequisites
- Node.js (v18 or above recommended)
- npm (v9 or above recommended)

### Installation
1. Clone the repository or download the source code.
2. Navigate to the frontend directory:
   ```bash
   cd "Digital Wallet System/Frontend"
   ```
3. Install dependencies:
   ```bash
   npm install
   ```


### Running the App
To start the development server:
```bash
npm start
```
The app will be available at `http://localhost:3000` by default.

#### Note
Make sure you have a `src/index.js` file as the entry point. If you see an error like:

```
Could not find a required file.
  Name: index.js
  Searched in: /path/to/your/project/src
```

Create a `src/index.js` file with the following content:

```js
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

### Building for Production
To build the app for production:
```bash
npm run build
```

## Project Structure
```
src/
  App.jsx
  index.js
  main.jsx
  api/
    client.js
    wallet-api.js
  components/
    button.jsx
    input.jsx
  constants/
    wallet-constants.js
  hooks/
    use-wallet.js
  pages/
    wallet-page.jsx
  utils/
    idempotency.js
```

## Dependencies
- React
- React DOM
- react-scripts
- crypto-js

## License
MIT
