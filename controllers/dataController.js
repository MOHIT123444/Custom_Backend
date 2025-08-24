// controllers/dataController.js
// CRUD operations for Example model stored in MongoDB.

// const Example = require('../models/Example'); // MongoDB model

// exports.createItem = async (req, res, next) => {
//   try {
//     const payload = req.validatedBody || req.body;
//     // Optionally attach owner: payload.owner = req.userId;
//     const item = new Example(payload);
//     // MONGO DB: save item to collection
//     await item.save();
//     res.status(201).json({ message: 'Item created', item });
//   } catch (err) {
//     next(err);
//   }
// };

// exports.getItems = async (req, res, next) => {
//   try {
//     // MONGO DB: fetch items (basic)
//     const items = await Example.find().limit(50);
//     res.json({ items });
//   } catch (err) {
//     next(err);
//   }
// };

// exports.getItem = async (req, res, next) => {
//   try {
//     const { id } = req.params;
//     // MONGO DB: find by id
//     const item = await Example.findById(id);
//     if (!item) {
//       const e = new Error('Item not found');
//       e.statusCode = 404;
//       throw e;
//     }
//     res.json({ item });
//   } catch (err) {
//     next(err);
//   }
// };

// exports.updateItem = async (req, res, next) => {
//   try {
//     const { id } = req.params;
//     const updates = req.validatedBody || req.body;
//     // MONGO DB: find & update
//     const item = await Example.findByIdAndUpdate(id, updates, { new: true });
//     if (!item) {
//       const e = new Error('Item not found');
//       e.statusCode = 404;
//       throw e;
//     }
//     res.json({ message: 'Updated', item });
//   } catch (err) {
//     next(err);
//   }
// };

// exports.deleteItem = async (req, res, next) => {
//   try {
//     const { id } = req.params;
//     // MONGO DB: delete
//     const item = await Example.findByIdAndDelete(id);
//     if (!item) {
//       const e = new Error('Item not found');
//       e.statusCode = 404;
//       throw e;
//     }
//     res.json({ message: 'Deleted' });
//   } catch (err) {
//     next(err);
//   }
// };


// ##########



const Example = require('../models/Example');

// Utility: Async wrapper to avoid repeating try/catch
const asyncHandler = fn => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// Utility: Standard response helper
const sendResponse = (res, statusCode, success, message, data = null) => {
  return res.status(statusCode).json({ success, message, data });
};

// CREATE
exports.createItem = asyncHandler(async (req, res) => {
  const payload = req.validatedBody || req.body;
  const item = await Example.create(payload);

  console.log(`[CREATE] New item created with id: ${item._id}`);

  return sendResponse(res, 201, true, 'Item created successfully', item);
});

// READ (all items)
exports.getItems = asyncHandler(async (req, res) => {
  const items = await Example.find().limit(50).lean();

  console.log(`[FETCH ALL] Retrieved ${items.length} items`);

  return sendResponse(res, 200, true, 'Items fetched successfully', items);
});

// READ (single item)
exports.getItem = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const item = await Example.findById(id).lean();

  if (!item) {
    return sendResponse(res, 404, false, 'Item not found');
  }

  console.log(`[FETCH] Item fetched with id: ${id}`);

  return sendResponse(res, 200, true, 'Item fetched successfully', item);
});

// UPDATE
exports.updateItem = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updates = req.validatedBody || req.body;

  const item = await Example.findByIdAndUpdate(id, updates, { new: true, runValidators: true }).lean();

  if (!item) {
    return sendResponse(res, 404, false, 'Item not found');
  }

  console.log(`[UPDATE] Item updated with id: ${id}`);

  return sendResponse(res, 200, true, 'Item updated successfully', item);
});

// DELETE
exports.deleteItem = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const item = await Example.findByIdAndDelete(id).lean();

  if (!item) {
    return sendResponse(res, 404, false, 'Item not found');
  }

  console.log(`[DELETE] Item deleted with id: ${id}`);

  return sendResponse(res, 200, true, 'Item deleted successfully', item);
});
