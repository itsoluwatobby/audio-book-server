const express = require('express');
const { mailController } = require('../controller');
const { requireApiKey } = require('../middleware/requireApiKey');

const mailRoutes = express.Router();

mailRoutes.post(
  '/send',
  requireApiKey,
  (req, res, next) => mailController.sendMail(req, res, next),
);

module.exports = mailRoutes;
