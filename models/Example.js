// models/ExampleModel.js
// === MONGO DB USAGE ===
// Defines Example documents stored in MongoDB (e.g., posts/tasks/items).


// below is the old code for the 
// const mongoose = require('mongoose');

// const ExampleSchema = new mongoose.Schema({
//   title: { type: String, required: true },
//   body: { type: String, default: '' },
//   owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
//   published: { type: Boolean, default: false },
// }, { timestamps: true });

// module.exports = mongoose.model('Example', ExampleSchema);


// adding new code that did crud operation in real db  

// models/ExampleModel.js
// ❓ What is this file?
// Mongoose schema & model for an "Item" in your app.
// Fields mirror what your Joi schema in routes/data.js expects.

const mongoose = require('mongoose');

// ⚠️ MongoDB/Mongoose is used here to define a collection schema and create a model.
//    Mongoose translates JS objects into MongoDB documents.
const ExampleSchema = new mongoose.Schema(
  {
    // Basic properties (match your Joi validator)
    name: {
      type: String,
      required: [true, 'Name is required'],
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [50, 'Name must be at most 50 characters'],
      trim: true,
    },
    description: {
      type: String,
      maxlength: [255, 'Description cannot exceed 255 characters'],
      default: '',
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price must be positive'],
    },
    quantity: {
      type: Number,
      required: [true, 'Quantity is required'],
      min: [0, 'Quantity cannot be negative'],
      validate: {
        validator: Number.isInteger,
        message: 'Quantity must be an integer',
      },
    },

    // Optional: If you later attach items to a user, keep this.
    // It’s not required now; routes don’t depend on it.
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: false,
    },
  },
  {
    timestamps: true, // adds createdAt, updatedAt
    versionKey: false, // hides __v
  }
);

// Index example (handy for search and perf later)
// ExampleSchema.index({ name: 1 });

module.exports = mongoose.model('Example', ExampleSchema);
