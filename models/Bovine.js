const mongoose = require('mongoose');

const identificationSchema = new mongoose.Schema(
  {
    idType: { type: String, required: true },
    idValue: { type: String, required: true },
    bodyLocation: { type: String },
    appliedDate: { type: Date },
  },
  { _id: false }
);

const bovineSchema = new mongoose.Schema(
  {
    farmId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Farm',
      required: true,
    },
    name: { type: String, required: true, trim: true },
    identificationNumber: { type: String, required: true, unique: true, trim: true },
    sex: { type: String, required: true, enum: ['macho', 'hembra'] },
    breed: { type: String, trim: true },
    color: { type: String, trim: true },
    birthDate: { type: Date },
    birthWeight: { type: Number, min: 0 },
    currentWeight: { type: Number, min: 0 },
    purpose: { type: String, trim: true },
    status: {
      type: String,
      enum: ['activo', 'vendido', 'fallecido', 'sacrificado'],
      default: 'activo',
    },
    entryType: {
      type: String,
      enum: ['nacimiento', 'compra'],
      required: true,
    },
    entryDate: { type: Date, required: true },
    exitDate: { type: Date },
    exitReason: { type: String },
    isActive: { type: Boolean, default: true },
    registeredBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    identifications: [identificationSchema],
  },
  {
    timestamps: true,
    collection: 'bovines',
    versionKey: false,
  }
);

module.exports = mongoose.model('Bovine', bovineSchema);
