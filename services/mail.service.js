const { BREVO_API_KEY } = require("../config/env");

class MailService {
  constructor() {
    this.templateId = 1;
    this.apiKey = BREVO_API_KEY;
  }

  async sendOTP({ email, name, otp }) {
    try {
      const response = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          accept: "application/json",
          "api-key": this.apiKey,
          "content-type": "application/json",
        },
        body: JSON.stringify({
          sender: {
            email: "venkimoon4@gmail.com",
            name: "Pinion",
          },
          templateId: this.templateId,
          params: {
            name,
            otp,
          },
          to: [
            {
              email,
              name,
            },
          ],
        }),
      });
      const data = await response.json();
      return data;
    } catch (error) {
      throw error;
    }
  }
}

const MailServices = new MailService();

module.exports = MailServices;
