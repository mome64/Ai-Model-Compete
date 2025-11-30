const express = require('express');
const { 
  startCompetition, 
  runCompetition, 
  evaluateResponses, 
  getLeaderboard 
} = require('../controllers/competitionController');

const router = express.Router();

router.route('/start').post(startCompetition);
router.route('/run').post(runCompetition);
router.route('/evaluate').post(evaluateResponses);
router.route('/:id/leaderboard').get(getLeaderboard);

module.exports = router;