const mongoose = require('mongoose');

const roundSchema = new mongoose.Schema({
  promptId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Prompt',
    required: true
  },
  modelIds: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Model'
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Round', roundSchema);