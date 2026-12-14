import mongoose from 'mongoose';
const { Schema } = mongoose;
const userSchema = new Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: String, googleId: { type: String, sparse: true, unique: true },
  fullName: String, verified: { type: Boolean, default: false },
  otpHash: String, otpExpires: Date, otpSent: Date, otpAttempts: { type: Number, default: 0 },
  resetHash: String, resetExpires: Date, totpSecret: String, totpLastStep: Number,
}, { timestamps: true });
const credentialSchema = new Schema({
  hash: { type: String, required: true, unique: true },
  user: { type: Schema.Types.ObjectId, ref: 'User' },
  kind: { type: String, required: true, enum: ['session', 'challenge', 'manage-challenge', 'manage', 'oauth'] },
  expires: { type: Date, required: true, index: { expires: 0 } },
  pendingSecret: String, returnTo: String, attempts: { type: Number, default: 0 },
});
export const User = mongoose.model('User', userSchema);
export const Credential = mongoose.model('Credential', credentialSchema);
