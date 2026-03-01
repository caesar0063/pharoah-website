const nodemailer = require('nodemailer');

exports.handler = async function (event, context) {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: "Method Not Allowed"
    };
  }

  // Parse the body
  const data = JSON.parse(event.body);
  const { name, email, message } = data;

  if (!name || !email || !message) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: "All fields are required." })
    };
  }

  // Configure your SMTP (for testing use Mailtrap, for production use your SMTP)
  let transporter = nodemailer.createTransport({
    host: "smtp.gmail.com", // Example: smtp.gmail.com or your mail provider's SMTP
    port: 465,
    secure: true,
    auth: {
      user: process.env.GMAIL_USER, // Replace with your smtp/mailtrap user
      pass: process.env.GMAIL_PASS // Replace with your smtp/mailtrap pass
    }
  });

  let mailOptions = {
    from: '"P-Energy Web" <Pharoah595@gmail.com>',

    to: "Pharoah595@gmail.com", // Where you want to receive the form submissions
    subject: "New message from P-Energy landing page",
    text: `Name: ${name}\nEmail: ${email}\nMessage:\n${message}`
  };

  try {
    await transporter.sendMail(mailOptions);
    return {
      statusCode: 200,
      body: JSON.stringify({ success: true, message: "Message sent!" })
    };
  } catch (error) {
      console.error(error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Failed to send message.", details: error.message })
    };
  }
};
