
This project is a **online marketplace website** where users can browse, search, and post items for sale. It includes user authentication, item listings, image uploads, and search filters.  
The frontend is built with **Vite + React**, and the backend uses **Node.js + Express**, with **MongoDB** as the database. 

## Prerequisites

- Node.js 
- npm
- MongoDB
- Git

## Setup Instructions

1. Make sure MongoDB is installed and running locally (or remotely). Default URI: `mongodb://localhost:27017/web-dev`

2. Create a `.env` file in the backend folder with:

PORT=4000
MONGO_URI=mongodb://localhost:27017/web-dev
ACCESS_TOKEN_SECRET="<putsecrettoken>"
REFRESH_TOKEN_SECRET="<putdifferenttoken>"
NODE_ENV="development"

3. Install dependencies

- Backend: `npm install` (run inside backend folder)  
- Frontend: `npm install` (run inside frontend folder)

4. Run the project

- Backend: `npm run dev` (inside backend folder, backend will run on http://localhost:4000)  
- Frontend: `npm run dev` (inside frontend folder, frontend will run on http://localhost:5173)

5. Open browser at `http://localhost:5173` to use the app. API requests will be proxied to the backend.


