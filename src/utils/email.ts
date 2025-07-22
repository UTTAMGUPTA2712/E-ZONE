import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransporter({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

export const sendApplicationStatusEmail = async (
    email: string, 
    studentName: string, 
    status: 'approved' | 'rejected',
    applicationId: string
) => {
    const subject = status === 'approved' 
        ? 'Application Approved - Welcome to EduCenter Academy!' 
        : 'Application Status Update - EduCenter Academy';

    const htmlContent = status === 'approved' ? `
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
                .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
                .success { color: #27ae60; font-weight: bold; }
                .footer { text-align: center; margin-top: 20px; color: #666; }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🎓 EduCenter Academy</h1>
                    <h2>Congratulations!</h2>
                </div>
                <div class="content">
                    <p>Dear ${studentName},</p>
                    <p class="success">Your application has been APPROVED!</p>
                    <p>We are delighted to welcome you to EduCenter Academy. Your journey towards excellence begins now!</p>
                    <p><strong>Application ID:</strong> ${applicationId}</p>
                    <p><strong>Next Steps:</strong></p>
                    <ul>
                        <li>Log in to your account to access courses</li>
                        <li>Complete your profile setup</li>
                        <li>Explore available courses and enroll</li>
                        <li>Join our student community</li>
                    </ul>
                    <p>If you have any questions, please don't hesitate to contact our support team.</p>
                    <p>Best regards,<br>EduCenter Academy Team</p>
                </div>
                <div class="footer">
                    <p>© ${new Date().getFullYear()} EduCenter Academy. All rights reserved.</p>
                </div>
            </div>
        </body>
        </html>
    ` : `
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                .header { background: linear-gradient(135deg, #e74c3c 0%, #c0392b 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
                .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
                .rejected { color: #e74c3c; font-weight: bold; }
                .footer { text-align: center; margin-top: 20px; color: #666; }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🎓 EduCenter Academy</h1>
                    <h2>Application Status Update</h2>
                </div>
                <div class="content">
                    <p>Dear ${studentName},</p>
                    <p class="rejected">We regret to inform you that your application has been rejected.</p>
                    <p><strong>Application ID:</strong> ${applicationId}</p>
                    <p>While we cannot approve your application at this time, we encourage you to:</p>
                    <ul>
                        <li>Review our admission requirements</li>
                        <li>Consider reapplying in the future</li>
                        <li>Contact our admissions team for guidance</li>
                    </ul>
                    <p>Thank you for your interest in EduCenter Academy.</p>
                    <p>Best regards,<br>EduCenter Academy Team</p>
                </div>
                <div class="footer">
                    <p>© ${new Date().getFullYear()} EduCenter Academy. All rights reserved.</p>
                </div>
            </div>
        </body>
        </html>
    `;

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject,
        html: htmlContent
    };

    try {
        await transporter.sendMail(mailOptions);
        return { success: true };
    } catch (error) {
        console.error('Email sending failed:', error);
        return { success: false, error };
    }
};

export const sendPasswordResetEmail = async (email: string, newPassword: string, userName: string) => {
    const subject = 'Password Reset - EduCenter Academy';
    
    const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
                .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
                .password { background: #fff; padding: 15px; border-radius: 5px; font-family: monospace; font-size: 18px; font-weight: bold; color: #667eea; text-align: center; border: 2px dashed #667eea; }
                .warning { background: #fff3cd; border: 1px solid #ffeaa7; padding: 15px; border-radius: 5px; margin: 20px 0; }
                .footer { text-align: center; margin-top: 20px; color: #666; }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🔐 EduCenter Academy</h1>
                    <h2>Password Reset</h2>
                </div>
                <div class="content">
                    <p>Dear ${userName},</p>
                    <p>Your password has been successfully reset. Here is your new password:</p>
                    <div class="password">${newPassword}</div>
                    <div class="warning">
                        <strong>⚠️ Important Security Notice:</strong>
                        <ul>
                            <li>Please log in immediately and change this password</li>
                            <li>Do not share this password with anyone</li>
                            <li>Keep this email secure and delete it after use</li>
                        </ul>
                    </div>
                    <p>If you did not request this password reset, please contact our support team immediately.</p>
                    <p>Best regards,<br>EduCenter Academy Team</p>
                </div>
                <div class="footer">
                    <p>© ${new Date().getFullYear()} EduCenter Academy. All rights reserved.</p>
                </div>
            </div>
        </body>
        </html>
    `;

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject,
        html: htmlContent
    };

    try {
        await transporter.sendMail(mailOptions);
        return { success: true };
    } catch (error) {
        console.error('Email sending failed:', error);
        return { success: false, error };
    }
};