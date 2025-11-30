const express = require('express');
const { addModel, getModels } = require('../controllers/modelController');

const router = express.Router();

router.route('/')
  .post(addModel)
  .get(getModels);

module.exports = router;