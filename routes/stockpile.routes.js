const express = require('express');
const { stockpileController } = require('../controller');
const { requireApiKey } = require('../middleware/requireApiKey');

const stockpileRoutes = express.Router();

stockpileRoutes.post(
  '/send-reminder',
  requireApiKey,
  (req, res, next) => stockpileController.sendReminder(req, res, next),
);

module.exports = stockpileRoutes;
