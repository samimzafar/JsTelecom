import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  // Extract data from the request body
  const { name, email, mobile, address, message } = await req.json();

  // Configure nodemailer transporter
  let transporter = nodemailer.createTransport({
    host: "premium145.web-hosting.com.",
    port: 465,
    secure: true,
    auth: {
      user: "support@letsoutsource.co.uk", // Your cPanel email address
      pass: "M,R^!fegR3yX", // The email account's password
    },
  });

  // Configure mail options
  const mailOptions = {
    from: `"${name}" <support@letsoutsource.co.uk>`,
    to: "jsher@letsoutsource.co.uk",
    mobile,
    address,
    replyTo: email,
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <h2 style="color: #fa721b;">New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Mobile:</strong> ${mobile}</p>
        <p><strong>Address:</strong> ${address}</p>
        <p><strong>Message:</strong></p>
        <div style="background: #f9f9f9; padding: 10px; border-left: 4px solid #fa721b;">
          ${message.replace(/\n/g, "<br>")}
        </div>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return new Response(
      JSON.stringify({ message: "Email sent successfully" }),
      { status: 200 }
    );
  } catch (error) {
    return new Response(JSON.stringify({ error: "Failed to send email" }), {
      status: 500,
    });
  }
}
