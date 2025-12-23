import nodemailer from "nodemailer";

export const sendInvoiceEmail = async (to, booking) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: `"Care.xyz" <${process.env.EMAIL_USER}>`,
    to,
    subject: "Care.xyz Booking Invoice",
    html: `
      <h3>Booking Successful</h3>
      <p>Service: ${booking.serviceName}</p>
      <p>Duration: ${booking.duration}</p>
      <p>Total: ৳${booking.totalCost}</p>
      <p>Status: ${booking.status}</p>
    `,
  });
};
