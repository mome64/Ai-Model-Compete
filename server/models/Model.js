const mongoose = require("mongoose");
const crypto = require("crypto");

const modelSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  provider: {
    type: String,
    required: true,
    trim: true,
  },
  endpoint: {
    type: String,
    required: true,
    trim: true,
  },
  apiKeyEncrypted: {
    type: String,
    required: true,
  },
  iv: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Method to encrypt API key before saving
modelSchema.methods.encryptApiKey = function (apiKey) {
  const algorithm = "aes-256-cbc";
  const key = crypto.scryptSync(
    process.env.ENCRYPTION_KEY || "default_key_for_dev",
    "GfG",
    32
  );
  const iv = crypto.randomBytes(16);

  const cipher = crypto.createCipheriv(algorithm, key, iv);
  let encrypted = cipher.update(apiKey, "utf8", "hex");
  encrypted += cipher.final("hex");

  this.apiKeyEncrypted = encrypted;
  this.iv = iv.toString("hex");
};

// Method to decrypt API key
modelSchema.methods.decryptApiKey = function () {
  const algorithm = "aes-256-cbc";
  const key = crypto.scryptSync(
    process.env.ENCRYPTION_KEY || "default_key_for_dev",
    "GfG",
    32
  );
  const iv = Buffer.from(this.iv, "hex");

  const decipher = crypto.createDecipheriv(algorithm, key, iv);
  let decrypted = decipher.update(this.apiKeyEncrypted, "hex", "utf8");
  decrypted += decipher.final("utf8");

  return decrypted;
};

module.exports = mongoose.model("Model", modelSchema);
