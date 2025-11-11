const express = require('express');
const router = express.Router();
const clientController = require('../controllers/client.controller');

router.post('/', clientController.createClient);

router.get("/total-sales/:id", clientController.getTotalSales);

module.exports = router;