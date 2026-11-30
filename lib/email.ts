import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_APP_PASSWORD,
  },
});

export const sendReviewNotification = async (
  reviewDetails: {
    productName: string;
    authorName: string;
    authorEmail?: string;
    rating: number;
    content: string;
  }
) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.NOTIFICATION_EMAIL || process.env.EMAIL_USER, // Allows sending to a different email
    subject: `New Product Review Pending Approval: ${reviewDetails.productName}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300;0,400;0,500;0,700&family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet">
      </head>
      <body style="margin: 0; padding: 40px 20px; background-color: #faf9f6; font-family: 'Montserrat', Arial, sans-serif; color: #111111;">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-w-4xl; margin: 0 auto; background-color: #ffffff; border: 1px solid #f0f0f0;">
          <tr>
            <td style="padding: 50px 40px; text-align: center; border-bottom: 1px solid #f0f0f0;">
              <p style="margin: 0; color: #C5A059; font-size: 10px; text-transform: uppercase; letter-spacing: 4px; font-weight: bold;">ME byREIGN</p>
              <h1 style="margin: 20px 0 0 0; font-family: 'Playfair Display', serif; font-size: 28px; font-weight: 400; color: #000000;">New Review Submitted</h1>
            </td>
          </tr>
          <tr>
            <td style="padding: 40px;">
              <p style="margin: 0 0 30px 0; font-size: 14px; line-height: 1.8; color: #555555;">
                A new customer experience has been shared for <strong>${reviewDetails.productName}</strong>. It is currently pending your curation.
              </p>
              
              <div style="background-color: #faf9f6; padding: 30px; margin-bottom: 40px; border-left: 3px solid #C5A059;">
                <p style="margin: 0 0 10px 0; font-size: 16px; font-family: 'Playfair Display', serif; font-weight: 600;">
                  ${reviewDetails.authorName}
                </p>
                ${reviewDetails.authorEmail ? `<p style="margin: 0 0 15px 0; font-size: 12px; color: #888888;">${reviewDetails.authorEmail}</p>` : ''}
                
                <p style="margin: 0 0 15px 0; color: #C5A059; font-size: 16px;">
                  ${'★'.repeat(reviewDetails.rating)}${'☆'.repeat(5 - reviewDetails.rating)}
                </p>
                
                <p style="margin: 0; font-size: 14px; line-height: 1.8; color: #333333; font-style: italic;">
                  "${reviewDetails.content}"
                </p>
              </div>

              <div style="text-align: center;">
                <a href="${process.env.NEXT_PUBLIC_SITE_URL || 'https://mebyreign.com'}/admin/reviews" 
                   style="display: inline-block; background-color: #000000; color: #ffffff; text-decoration: none; padding: 16px 32px; font-size: 10px; text-transform: uppercase; letter-spacing: 3px; font-weight: bold; border: 1px solid #000000;">
                  View or Accept Review
                </a>
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding: 30px 40px; text-align: center; background-color: #faf9f6; border-top: 1px solid #f0f0f0;">
              <p style="margin: 0; font-size: 10px; color: #999999; text-transform: uppercase; letter-spacing: 2px;">
                ME byREIGN CMS System
              </p>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent: ' + info.response);
    return { success: true };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, error };
  }
};

export const sendContactNotification = async (
  contactDetails: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }
) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.NOTIFICATION_EMAIL || process.env.EMAIL_USER,
    subject: `New Contact Request: ${contactDetails.subject}`,
    replyTo: contactDetails.email,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300;0,400;0,500;0,700&family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet">
      </head>
      <body style="margin: 0; padding: 40px 20px; background-color: #faf9f6; font-family: 'Montserrat', Arial, sans-serif; color: #111111;">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-w-4xl; margin: 0 auto; background-color: #ffffff; border: 1px solid #f0f0f0;">
          <tr>
            <td style="padding: 50px 40px; text-align: center; border-bottom: 1px solid #f0f0f0;">
              <p style="margin: 0; color: #C5A059; font-size: 10px; text-transform: uppercase; letter-spacing: 4px; font-weight: bold;">ME byREIGN</p>
              <h1 style="margin: 20px 0 0 0; font-family: 'Playfair Display', serif; font-size: 28px; font-weight: 400; color: #000000;">New Contact Form Submission</h1>
            </td>
          </tr>
          <tr>
            <td style="padding: 40px;">
              <p style="margin: 0 0 30px 0; font-size: 14px; line-height: 1.8; color: #555555;">
                You have received a new message from the contact form.
              </p>
              
              <div style="background-color: #faf9f6; padding: 30px; margin-bottom: 40px; border-left: 3px solid #C5A059;">
                <p style="margin: 0 0 10px 0; font-size: 16px; font-family: 'Playfair Display', serif; font-weight: 600;">
                  ${contactDetails.name}
                </p>
                <p style="margin: 0 0 15px 0; font-size: 12px; color: #888888;">${contactDetails.email}</p>
                
                <p style="margin: 0 0 5px 0; font-size: 14px; font-weight: 600; color: #111111;">
                  Subject: ${contactDetails.subject}
                </p>
                
                <p style="margin: 15px 0 0 0; font-size: 14px; line-height: 1.8; color: #333333;">
                  ${contactDetails.message.replace(/\n/g, '<br>')}
                </p>
              </div>

              <div style="text-align: center;">
                <a href="mailto:${contactDetails.email}" 
                   style="display: inline-block; background-color: #000000; color: #ffffff; text-decoration: none; padding: 16px 32px; font-size: 10px; text-transform: uppercase; letter-spacing: 3px; font-weight: bold; border: 1px solid #000000;">
                  Reply to Customer
                </a>
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding: 30px 40px; text-align: center; background-color: #faf9f6; border-top: 1px solid #f0f0f0;">
              <p style="margin: 0; font-size: 10px; color: #999999; text-transform: uppercase; letter-spacing: 2px;">
                ME byREIGN System
              </p>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Contact email sent: ' + info.response);
    return { success: true };
  } catch (error) {
    console.error('Error sending contact email:', error);
    return { success: false, error };
  }
};


// ─── VIP Club ────────────────────────────────────────────────────────────────

export interface VipSignupDetails {
  name: string;
  email: string;
  phone: string;
  feedback: string;
}

/** Escapes text typed by customers so it can't inject HTML into the email */
const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export const buildVipSignupEmail = (details: VipSignupDetails) => {
  const name = escapeHtml(details.name || 'Someone');
  const email = escapeHtml(details.email);
  const phone = escapeHtml(details.phone);
  const feedback = escapeHtml(details.feedback).replace(/\n/g, '<br>');
  // Digits (and a leading +) for tap-to-call / tap-to-text links
  const phoneLink = details.phone.trim().startsWith('+')
    ? `+${details.phone.replace(/\D/g, '')}`
    : details.phone.replace(/\D/g, '');

  const row = (label: string, value: string) => `
    <tr>
      <td style="padding: 10px 0; font-size: 10px; text-transform: uppercase; letter-spacing: 2px; color: #999999; width: 90px; vertical-align: top;">${label}</td>
      <td style="padding: 10px 0; font-size: 15px; color: #111111;">${value}</td>
    </tr>`;

  const subject = `New VIP Club member: ${(details.name || details.email).replace(/[\r\n]+/g, ' ')}`;

  const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300;0,400;0,500;0,700&family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet">
      </head>
      <body style="margin: 0; padding: 40px 20px; background-color: #faf9f6; font-family: 'Montserrat', Arial, sans-serif; color: #111111;">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #f0f0f0;">
          <tr>
            <td style="padding: 50px 40px; text-align: center; border-bottom: 1px solid #f0f0f0;">
              <p style="margin: 0; color: #C5A059; font-size: 10px; text-transform: uppercase; letter-spacing: 4px; font-weight: bold;">ME byREIGN VIP Club</p>
              <h1 style="margin: 20px 0 0 0; font-family: 'Playfair Display', serif; font-size: 28px; font-weight: 400; color: #000000;">Someone Just Joined! 💛</h1>
            </td>
          </tr>
          <tr>
            <td style="padding: 40px;">
              <p style="margin: 0 0 24px 0; font-size: 14px; line-height: 1.8; color: #555555;">
                <strong>${name}</strong> signed up for your VIP list on the website.
              </p>

              <div style="background-color: #faf9f6; padding: 20px 30px; margin-bottom: 30px; border-left: 3px solid #C5A059;">
                <table width="100%" cellpadding="0" cellspacing="0">
                  ${details.name ? row('Name', name) : ''}
                  ${row('Email', `<a href="mailto:${email}" style="color: #111111;">${email}</a>`)}
                  ${row('Phone', `<a href="tel:${phoneLink}" style="color: #111111;">${phone}</a>`)}
                </table>
              </div>

              ${
                feedback
                  ? `<p style="margin: 0 0 10px 0; font-size: 10px; text-transform: uppercase; letter-spacing: 2px; color: #999999;">Their feedback</p>
              <p style="margin: 0 0 30px 0; font-size: 14px; line-height: 1.8; color: #333333; font-style: italic;">“${feedback}”</p>`
                  : ''
              }

              <p style="margin: 0 0 30px 0; font-size: 12px; line-height: 1.7; color: #888888;">
                They agreed to receive emails and texts from ME byREIGN about sales, new products, and special offers.
              </p>

              <div style="text-align: center;">
                <a href="mailto:${email}"
                   style="display: inline-block; margin: 4px; background-color: #000000; color: #ffffff; text-decoration: none; padding: 16px 28px; font-size: 10px; text-transform: uppercase; letter-spacing: 3px; font-weight: bold; border: 1px solid #000000;">
                  Email Them
                </a>
                <a href="sms:${phoneLink}"
                   style="display: inline-block; margin: 4px; background-color: #ffffff; color: #000000; text-decoration: none; padding: 16px 28px; font-size: 10px; text-transform: uppercase; letter-spacing: 3px; font-weight: bold; border: 1px solid #000000;">
                  Text Them
                </a>
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding: 30px 40px; text-align: center; background-color: #faf9f6; border-top: 1px solid #f0f0f0;">
              <p style="margin: 0; font-size: 10px; color: #999999; text-transform: uppercase; letter-spacing: 2px;">
                ME byREIGN System
              </p>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `;

  return { subject, html };
};

export const sendVipSignupNotification = async (details: VipSignupDetails) => {
  const { subject, html } = buildVipSignupEmail(details);

  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.NOTIFICATION_EMAIL || process.env.EMAIL_USER,
      replyTo: details.email,
      subject,
      html,
    });
    console.log('VIP signup email sent: ' + info.response);
    return { success: true };
  } catch (error) {
    console.error('Error sending VIP signup email:', error);
    return { success: false, error };
  }
};
