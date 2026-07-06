import nodemailer from "nodemailer";
import fs from "fs";
import dotenv from "dotenv";
dotenv.config();

if (!process.env.EMAIL_USER) {
    throw new Error("EMAIL_USER is missing.");
}

if (!process.env.EMAIL_PASS) {
    throw new Error("EMAIL_PASS is missing.");
}
const transporter = nodemailer.createTransport({

    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }

});

try {
    await transporter.verify();
    console.log("SMTP connection successful.");
} catch (err) {
    console.error("SMTP verification failed:", err.message);
}

export async function sendApplicationEmail({ recruiterEmail, recruiterName, company, jobTitle, resumePath }) {

    if (!fs.existsSync(resumePath)) {
        throw new Error(`Resume not found at: ${resumePath}`);
    }

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: recruiterEmail,
        subject: `Application for ${jobTitle}`,

        text: `Dear ${recruiterName},

I hope you are doing well.

I came across the ${jobTitle} opportunity at ${company} and would like to apply for the position.

Please find my resume attached for your review. I would appreciate the opportunity to discuss how my skills and experience align with your requirements.

Thank you for your time and consideration.

Best Regards,
Candidate
`,

        attachments: [
            {
                filename: "Resume.pdf",
                path: resumePath
            }
        ]
    };

    const info = await transporter.sendMail(mailOptions);

    console.log("=================================");
    console.log("Email Sent Successfully");
    console.log("Message ID:", info.messageId);
    console.log("To:", recruiterEmail);
    console.log("=================================");

    return info;
}