const express = require('express');
const router = express.Router();
const incentiveController = require('../controllers/incentive.controller');

router.post('/', incentiveController.createIncentive);
// Define more routes as needed

module.exports = router;