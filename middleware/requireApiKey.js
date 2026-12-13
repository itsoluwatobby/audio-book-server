const config = require('../config');
const { throwUnauthorizedError } = require('../utils/throwErrors');

exports.requireApiKey = (req, res, next) => {
  try {
    const apiKey = req.headers['x-api-key'];
    if (!apiKey || apiKey !== config.ADMIN_API_KEY) {
      return throwUnauthorizedError('Invalid or missing API key');
    }
    next();
  } catch (error) {
    next(error);
  }
};
