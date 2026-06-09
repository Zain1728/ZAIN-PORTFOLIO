# Muhammad Zain Premium MERN Developer Portfolio

A world-class, production-ready Full Stack MERN portfolio featuring a luxury white + gold aesthetic, dark/light mode, animated sections, and a live contact form supported by Express and MongoDB.

## Tech Stack

- Frontend: React 18, Vite, Bootstrap 5, Framer Motion, React Icons
- Backend: Node.js, Express
- Database: MongoDB + Mongoose
- HTTP Client: Axios
- Tooling: ESLint, dotenv, nodemon, concurrently

## Project Structure

- `client/` — React frontend with Vite
- `server/` — Express backend API

## Run Locally

1. Install dependencies:
   ```bash
   npm install
   npm install --prefix client
   npm install --prefix server
   ```
2. Create a `.env` file in `server/` and add your MongoDB connection string:
   ```env
   MONGO_URI=your_mongodb_uri
   PORT=5000
   ```
3. Start both apps:
   ```bash
   npm run dev
   ```

## API Endpoints

- `POST /api/contact` — save a contact form submission
- `GET /api/contact` — list saved submissions (admin)
