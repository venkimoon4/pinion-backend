const alphaNumeric = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const numeric = "1234567890";

const generateAccountId = () => {
  let accountId = "PI-";
  const now = new Date();
  accountId += now.getSeconds();
  accountId += now.getTime();
  for (let i = 0; i <= 5; i++) {
    const randomNumber = Math.round(Math.random() * 35);
    accountId += alphaNumeric.charAt(randomNumber);
  }
  accountId += now.getMonth();
  accountId += now.getFullYear();
  return accountId;
};

const generateOTP = () => {
  let otp = "";
  for (let i = 0; i <= 5; i++) {
    const randomNumber = Math.round(Math.random() * 9);
    otp += numeric.charAt(randomNumber);
  }
  return otp;
};

module.exports = {
  generateAccountId,
  generateOTP
};
