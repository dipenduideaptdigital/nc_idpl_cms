import { transporter } from "../../config/mail.js";
import { env } from "../../config/env.js";
import { logger } from "../../config/logger.js";

export const sendEmail = async ({ to, subject, html, text }) => {
  try {
    const info = await transporter.sendMail({
      from: `${env.FROM_NAME} <${env.FROM_EMAIL}>`,
      to,
      subject,
      text,
      html,
    });

    if (!info.accepted?.length) {
      throw new Error("SMTP server did not accept the recipient.");
    }

    logger.info({
      message: "Email accepted by SMTP server",
      to,
      subject,
      messageId: info.messageId,
      accepted: info.accepted,
      rejected: info.rejected,
      response: info.response,
    });

    return info;

  } catch (error) {
    logger.error({
      message: "Email sending failed",
      to,
      subject,
      code: error.code,
      responseCode: error.responseCode,
      command: error.command,
      smtpResponse: error.response,
      error: error.message,
    });

    throw error;
  }
};