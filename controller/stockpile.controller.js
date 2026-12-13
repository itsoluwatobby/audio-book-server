const { stockpileServices } = require('../service');
const { responseBody } = require('../utils/responseBody');

class StockpileController {
  async sendReminder(req, res, next) {
    try {
      const data = await stockpileServices.sendReminder(req.body);
      responseBody({ res, message: 'Reminder email sent', data });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new StockpileController();
