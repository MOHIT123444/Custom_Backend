// routes/data.js

const express = require('express');
const router = express.Router();
const Joi = require('joi');
const validateInput = require('../middleware/validateInput');
const dataController = require('../controllers/dataController');
const auth = require('../middleware/auth');

// Define item schema with Joi
const itemSchema = Joi.object({
  name: Joi.string().min(2).max(50).required(),
  description: Joi.string().max(255).optional(),
  price: Joi.number().positive().required(),
  quantity: Joi.number().integer().min(0).required()
});

// ---------------- REAL CRUD ROUTES ----------------
router.post('/', auth.requireAuth(), validateInput(itemSchema), dataController.createItem);

router.get('/', dataController.getItems);
router.get('/:id', dataController.getItem);

router.put('/:id', auth.requireAuth(), validateInput(itemSchema), dataController.updateItem);
router.delete('/:id', auth.requireAuth(), dataController.deleteItem);

// ---------------- TEST ROUTES ----------------
router.get('/test/all', (req, res) => {
  res.json({ message: "GET all data endpoint working ✅" });
});

router.post('/test/add', (req, res) => {
  const { name } = req.body;
  res.json({ message: `POST add endpoint working ✅`, received: name });
});

router.put('/test/update/:id', (req, res) => {
  const { id } = req.params;
  const { name } = req.body;
  res.json({ message: `PUT update endpoint working ✅`, id, updatedName: name });
});

router.delete('/test/delete/:id', (req, res) => {
  const { id } = req.params;
  res.json({ message: `DELETE endpoint working ✅`, deletedId: id });
});

// ✅ Only one export
module.exports = router;
