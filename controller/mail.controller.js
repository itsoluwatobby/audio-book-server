const { mailValidators } = require('../validators');
const { mailServices } = require('../service');
const { throwBadRequestError } = require('../utils/throwErrors');
const { responseBody } = require('../utils/responseBody');

class MailController {
  async sendMail(req, res, next) {
    try {
      const validatorResponse = mailValidators.sendMailValidator(req.body);
      if (validatorResponse.error) return throwBadRequestError(validatorResponse.error);

      await mailServices.sendEmail(req.body);
      responseBody({ res, message: 'Email sent' });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new MailController();
