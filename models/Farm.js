const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    role: { type: String, required: true },
    isActive: { type: Boolean, default: true },
    assignedAt: { type: Date, default: Date.now },
    assignedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { _id: false }
);

const farmSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 255 },
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    address: { type: String, required: true, minlength: 5 },
    department: {
      _id: { type: mongoose.Schema.Types.ObjectId, required: true },
      name: { type: String, required: true },
    },
    cityMunicipality: { type: String, required: true, minlength: 3 },
    totalArea: { type: Number, required: true, min: 0 },
    areaUnit: {
      type: String,
      enum: ['hectareas', 'metros', 'fanegadas'],
      default: 'hectareas',
    },
    purpose: {
      _id: { type: mongoose.Schema.Types.ObjectId, required: true },
      name: { type: String, required: true },
    },
    farmIdentifier: {
      type: String,
      required: true,
      unique: true,
      match: /^FIN-[0-9]{3}$/,
    },
    phone: { type: String, match: /^[0-9]{10,15}$/ },
    isActive: { type: Boolean, default: true },
    members: [memberSchema],
  },
  {
    timestamps: true,
    collection: 'farms',
    versionKey: false,
  }
);

module.exports = mongoose.model('Farm', farmSchema);
