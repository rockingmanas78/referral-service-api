const express = require('express');
const router = express.Router();
const serviceController = require('../controllers/service.controller');

router.post('/', serviceController.createService);
// Define more routes as needed

module.exports = router;