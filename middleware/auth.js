// // # optional auth middleware (JWT)
// // middlewares/auth.js


// const jwt = require('jsonwebtoken');
// const User = require('../models/User');

// const requireAuth = (options = {}) => {
//   return async (req, res, next) => {
//     try {
//       const token = req.headers.authorization?.split(' ')[1];
//       if (!token) return res.status(401).json({ error: 'No token provided' });

//       const decoded = jwt.verify(token, process.env.JWT_SECRET);

//       if (options.attachUserDoc) {
//         const user = await User.findById(decoded.id);
//         if (!user) return res.status(404).json({ error: 'User not found' });
//         req.user = user;
//       } else {
//         req.user = decoded;
//       }

//       next();
//     } catch (err) {
//       res.status(401).json({ error: 'Unauthorized' });
//     }
//   };
// };

// module.exports = { requireAuth };


  
// middleware/auth.js
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const requireAuth = (options = {}) => {
  return async (req, res, next) => {
    try {
      // ✅ Check if Authorization header exists
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Authorization header missing or malformed' });
      }

      // ✅ Extract token
      const token = authHeader.split(' ')[1];
      if (!token) {
        return res.status(401).json({ error: 'No token provided' });
      }

      // ✅ Verify JWT with secret
      if (!process.env.JWT_SECRET) {
        console.error("❌ JWT_SECRET is missing in .env file");
        return res.status(500).json({ error: 'Internal server error (JWT misconfigured)' });
      }

      let decoded;
      try {
        decoded = jwt.verify(token, process.env.JWT_SECRET);
      } catch (err) {
        console.error("❌ JWT verification failed:", err.message);
        return res.status(401).json({ error: 'Invalid or expired token' });
      }

      // ✅ Attach user if required
      if (options.attachUserDoc) {
        try {
          const user = await User.findById(decoded.id);
          if (!user) {
            return res.status(404).json({ error: 'User not found' });
          }
          req.user = user;
        } catch (dbErr) {
          console.error("❌ DB error fetching user:", dbErr.message);
          return res.status(500).json({ error: 'Database error' });
        }
      } else {
        req.user = decoded;
      }

      // ✅ Pass to next middleware/controller
      next();
    } catch (err) {
      console.error("❌ Auth middleware error:", err.message);
      res.status(500).json({ error: 'Authentication middleware failed' });
    }
  };
};

module.exports = { requireAuth };
