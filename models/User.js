const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: {
      type: String, required: true, unique: true,
      trim: true, lowercase: true,
    },
    documentNumber: { type: String, required: true, unique: true },
    documentType: {
      type: String, required: true,
      enum: ['CC', 'CE', 'NIT', 'PAS'],
    },
    phone: { type: String, required: true },
    hashedPassword: { type: String, required: true },
    isActive: { type: Boolean, default: true },
    emailVerified: { type: Boolean, default: false },
    tokenVersion: { type: Number, default: 0 },
    acceptedTerms: { type: Boolean, default: false },
    acceptedDataPolicy: { type: Boolean, default: false },
  },
  {
    timestamps: true,
    collection: 'users',
    versionKey: false,
  }
);

userSchema.pre('save', async function (next) {
  if (!this.isModified('hashedPassword')) return next();
  const salt = await bcrypt.genSalt(12);
  this.hashedPassword = await bcrypt.hash(this.hashedPassword, salt);
  next();
});

userSchema.methods.compararPassword = async function (passwordPlano) {
  return bcrypt.compare(passwordPlano, this.hashedPassword);
};

userSchema.set('toJSON', {
  transform: (_doc, ret) => {
    delete ret.hashedPassword;
    return ret;
  },
});

module.exports = mongoose.model('User', userSchema);
