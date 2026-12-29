// Vercel serverless entry point. backend/main.js exports the Express app and,
// since it is required rather than run directly, opens no port of its own.
// Vercel routes only /api/* here; the built frontend is served from the CDN,
// so the browser talks to one origin and there is no CORS step.
module.exports = require("../backend/main.js");
