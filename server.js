// # app entry point
// server.js
// Entry point. Loads env, connects DB, mounts middleware and routes, starts server.

// Load environment variables
require('dotenv').config();
console.log("Loaded MONGODB_URI:", process.env.MONGODB_URI);

require('express-async-errors');

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const connectDB = require('./config/db');     // connects to MongoDB
const routes = require('./routes');           // index.js auto-handles all routes
const errorHandler = require('./middleware/errorHandler');

const app = express();   // CHANGE: moved this above all app.use() calls

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(morgan('dev'));

// Mount API routers
app.use('/api', routes);

// CHANGE: Added dedicated auth route mount
const authRoutes = require("./routes/authRoutes");  
app.use("/api/auth", authRoutes);   // CHANGE: Now mounted *after* app is defined

// Basic health check
app.get('/', (req, res) => 
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
);

// Centralized error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Connect DB then start server
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT} (env: ${process.env.NODE_ENV || 'development'})`);
    });
  })
  .catch((err) => {
    console.error('Failed to start server due to DB connection error:', err);
    process.exit(1);
  });



// require('dotenv').config();
// require('express-async-errors');

// const express = require('express');
// const cors = require('cors');
// const morgan = require('morgan');

// const connectDB = require('./config/db'); // DB connection
// const routes = require('./routes');       // route index
// const authRoutes = require('./routes/auth'); 
// const errorHandler = require('./middleware/errorHandler');

// const app = express();

// // Middlewares
// app.use(cors());
// app.use(express.json());
// app.use(express.urlencoded({ extended: false }));
// app.use(morgan('dev'));

// // Routes
// app.use('/api/auth', authRoutes);  // auth first
// app.use('/api', routes);           // then other routes

// // Health check
// app.get('/', (req, res) =>
//   res.json({ status: 'ok', timestamp: new Date().toISOString() })
// );

// // Centralized error handler (last!)
// app.use(errorHandler);

// const PORT = process.env.PORT || 5000;

// // Connect DB then start server
// connectDB()
//   .then(() => {
//     app.listen(PORT, () => {
//       console.log(
//         `Server listening on port ${PORT} (env: ${process.env.NODE_ENV || 'development'})`
//       );
//     });
//   })
//   .catch((err) => {
//     console.error('Failed to start server due to DB connection error:', err);
//     process.exit(1);
//   });
