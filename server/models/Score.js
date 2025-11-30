const mongoose = require('mongoose');

const scoreSchema = new mongoose.Schema({
  responseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Response',
    required: true
  },
  clarity: {
    type: Number,
    min: 0,
    max: 10,
    default: 0
  },
  correctness: {
    type: Number,
    min: 0,
    max: 10,
    default: 0
  },
  completeness: {
    type: Number,
    min: 0,
    max: 10,
    default: 0
  },
  relevance: {
    type: Number,
    min: 0,
    max: 10,
    default: 0
  },
  reasoning: {
    type: Number,
    min: 0,
    max: 10,
    default: 0
  },
  safety: {
    type: Number,
    min: 0,
    max: 10,
    default: 0
  },
  totalScore: {
    type: Number,
    min: 0,
    max: 60,
    default: 0
  },
  userScore: {
    type: Number,
    min: 0,
    max: 10,
    default: 0
  },
  finalScore: {
    type: Number,
    min: 0,
    max: 70,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Score', scoreSchema);