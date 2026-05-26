# Luxury Motors - Deployment

## Local run
1. Install dependencies:
   - `npm install`
2. Start:
   - `npm start`
3. Open: `http://localhost:3000`

## Node/Express requirements
- `server.js` expects JSON files at project root:
  - `vehicles.json`
  - `services.json`
- `server.js` expects Handlebars views:
  - `views/`
- `server.js` serves static files from:
  - `public/`

## Static assets
Move your current static files into `public/`:
- `styles.css` -> `public/styles.css`
- `script.js` -> `public/script.js`

Then update any references if they used relative (non-root) paths.

