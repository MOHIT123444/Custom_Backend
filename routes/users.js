// // # /api/users
// // routes/users.js
// const express = require('express');
// const router = express.Router();
// const Joi = require('joi');

// const validateInput = require('../middleware/validateInput');
// const userController = require('../controllers/userController');

// const registerSchema = Joi.object({
//   name: Joi.string().required(),
//   email: Joi.string().email().required(),
//   password: Joi.string().min(6).required()
// });
// const loginSchema = Joi.object({
//   email: Joi.string().email().required(),
//   password: Joi.string().required()
// });

// router.post('/register', validateInput(registerSchema), userController.register);
// router.post('/login', validateInput(loginSchema), userController.login);

// // Example protected route (add auth middleware later)
// router.get('/profile', userController.profile);

// module.exports = router;

// thi below code is adding for auth.js 

const express = require('express');
const router = express.Router();
const Joi = require('joi');
const validateInput = require('../middleware/validateInput');
const userController = require('../controllers/userController');
const { registerSchema, loginSchema } = require("../validators/userValidator"); // added after an error "registerSchema is not defined"
const auth = require('../middleware/auth');

 // ...schemas...

 router.post('/register', validateInput(registerSchema), userController.register);
 router.post('/login', validateInput(loginSchema), userController.login);

-// Example protected route (add auth middleware later)
-router.get('/profile', userController.profile);
+// Protected route: requires valid JWT; also loads user doc from MongoDB
+router.get('/profile', auth.requireAuth({ attachUserDoc: true }), userController.profile);

 module.exports = router;
