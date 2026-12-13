const chapterValidators = require('./chapters.validators')
const audioValidators = require('./audio.validators');
const appConfigValidators = require('./appConfig.validators');
const commentValidators = require('./comment.validators');
const contactUsValidators = require('./contactUs.validators');
const stockpileValidators = require('./stockpile.validators');
const mailValidators = require('./mail.validators');

module.exports = {
  chapterValidators,
  audioValidators,
  appConfigValidators,
  commentValidators,
  contactUsValidators,
  stockpileValidators,
  mailValidators,
};
