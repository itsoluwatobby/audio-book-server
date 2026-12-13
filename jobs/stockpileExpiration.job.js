const cron = require('node-cron');
const { stockpileServices } = require('../service');

function startStockpileExpirationJob() {
  // Runs once a day at 09:00 Lagos time, regardless of the host server's own timezone
  cron.schedule('0 9 * * *', async () => {
    console.log('Running daily stockpile expiration check...');
    try {
      await stockpileServices.checkExpiringPiles();
    } catch (err) {
      console.log(`Stockpile expiration job failed: ${err.message}`);
    }
  }, { timezone: 'Africa/Lagos' });
}

module.exports = { startStockpileExpirationJob };
