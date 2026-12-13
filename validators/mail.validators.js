const Joi = require('joi');

class MailValidator {
  sendMailValidator = (data) => {
    const schema = Joi.object({
      to: Joi.string().email({ tlds: false }).required(),
      subject: Joi.string().required(),
      html: Joi.string().required(),
    });
    const validatorResponse = schema.validate(data);
    return { valid: !validatorResponse.error, error: validatorResponse.error?.message };
  }
}

module.exports = new MailValidator();
