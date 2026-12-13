const Joi = require('joi');

class StockpileValidator {
  sendReminderValidator = (data) => {
    const schema = Joi.object({
      pileId: Joi.string().required(),
    });
    const validatorResponse = schema.validate(data);
    return { valid: !validatorResponse.error, error: validatorResponse.error?.message };
  }
}

module.exports = new StockpileValidator();
