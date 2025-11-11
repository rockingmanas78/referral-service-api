const express = require('express');
const router = express.Router();
const brokerController = require('../controllers/broker.controller');

router.post('/', brokerController.createBroker);

router.get('/total-incentive/:id', brokerController.getTotalIncentive)
// Define more routes as needed

module.exports = router;