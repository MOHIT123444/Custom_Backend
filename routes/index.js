// # combine routes here
// routes/index.js
// const express = require('express');
// const router = express.Router();

// const usersRouter = require('./users');
// const dataRouter = require('./data');

// router.use('/users', usersRouter);
// router.use('/data', dataRouter);

// module.exports = router;

// routes/index.js
const express = require('express');
const router = express.Router();

const usersRouter = require('./users');
const dataRouter = require('./data');
const authRouter = require('./auth');  // add auth routes

router.use('/users', usersRouter);
router.use('/data', dataRouter);
router.use('/auth', authRouter);       // mount auth route

module.exports = router;
