const Model = require('../models/Model');

// @desc    Add a new model
// @route   POST /api/models
// @access  Public
const addModel = async (req, res) => {
  try {
    const { name, provider, endpoint, apiKey } = req.body;

    // Validate required fields
    if (!name || !provider || !endpoint || !apiKey) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please provide all required fields: name, provider, endpoint, apiKey' 
      });
    }

    // Create new model instance
    const model = new Model({
      name,
      provider,
      endpoint
    });

    // Encrypt API key
    model.encryptApiKey(apiKey);

    // Save model to database
    const savedModel = await model.save();

    res.status(201).json({
      success: true,
      data: savedModel
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Get all models
// @route   GET /api/models
// @access  Public
const getModels = async (req, res) => {
  try {
    const models = await Model.find().select('-apiKeyEncrypted -iv');

    res.status(200).json({
      success: true,
      count: models.length,
      data: models
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

module.exports = {
  addModel,
  getModels
};