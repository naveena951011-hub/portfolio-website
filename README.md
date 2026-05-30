# Naveena Portfolio Website

A full-stack portfolio website with a Node.js + Express backend and a frontend served from `index.html`.

## Features
- Responsive portfolio landing page
- LinkedIn and GitHub links
- Featured project cards with images
- Project submission form with backend save support
- Dynamic project list loaded from MongoDB
- Environment config via `.env`

## Run locally
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file with your MongoDB connection string:
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.gbi6tq1.mongodb.net/portfolioDB?retryWrites=true&w=majority
   ```
3. Start the app:
   ```bash
   npm start
   ```
4. Open `http://localhost:3000`

## Development
Start with automatic restarts:
```bash
npm run dev
```

## Deployment
This app can be deployed to platforms that support Node.js servers, such as Vercel, Render, or Heroku.

### Deploy to Render
- Create a new Web Service
- Set the build command to `npm install`
- Set the start command to `npm start`
- Add an environment variable for `MONGODB_URI`

### Deploy to Vercel
- Use the existing `package.json`
- Ensure `npm start` runs the server
- Add `MONGODB_URI` to Vercel environment variables

## Ignore files
This project excludes `node_modules/` and `.env` from version control.
