'use server';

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
        ? '🎓 Application Approved - Welcome to EduCenter Academy!' 
        : '📋 Application Status Update - EduCenter Academy';

    const htmlContent = status === 'approved' ? `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Application Approved</title>
            <style>
                body { 
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif; 
                    line-height: 1.6; 
                    color: #333; 
                    margin: 0; 
                    padding: 0; 
                    background-color: #f5f5f5;
                }
                .container { 
                    max-width: 600px; 
                    margin: 20px auto; 
                    background: white;
                    border-radius: 12px;
                    overflow: hidden;
                    box-shadow: 0 4px 20px rgba(0,0,0,0.1);
                }
                .header { 
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
                    color: white; 
                    padding: 40px 30px; 
                    text-align: center; 
                }
                .header h1 { 
                    margin: 0 0 10px 0; 
                    font-size: 28px; 
                    font-weight: 700; 
                }
                .header h2 { 
                    margin: 0; 
                    font-size: 20px; 
                    font-weight: 400; 
                    opacity: 0.9; 
                }
                .content { 
                    padding: 40px 30px; 
                }
                .success { 
                    color: #27ae60; 
                    font-weight: 600; 
                    font-size: 18px; 
                    margin-bottom: 20px;
                    text-align: center;
                }
                .app-id {
                    background: #f8f9fa;
                    padding: 15px;
                    border-radius: 8px;
                    margin: 20px 0;
                    border-left: 4px solid #667eea;
                }
                .next-steps {
                    background: #e8f4fd;
                    padding: 20px;
                    border-radius: 8px;
                    margin: 20px 0;
                }
                .next-steps h3 {
                    color: #1976d2;
                    margin-top: 0;
                }
                .next-steps ul {
                    margin: 10px 0;
                    padding-left: 20px;
                }
                .next-steps li {
                    margin: 8px 0;
                }
                .footer { 
                    text-align: center; 
                    padding: 30px; 
                    background: #f8f9fa;
                    color: #666; 
                    font-size: 14px;
                }
                .cta-button {
                    display: inline-block;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    padding: 12px 30px;
                    text-decoration: none;
                    border-radius: 6px;
                    font-weight: 600;
                    margin: 20px 0;
                }
                @media (max-width: 600px) {
                    .container { margin: 10px; }
                    .header, .content { padding: 30px 20px; }
                    .header h1 { font-size: 24px; }
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🎓 EduCenter Academy</h1>
                    <h2>Congratulations!</h2>
                </div>
                <div class="content">
                    <p>Dear <strong>${studentName}</strong>,</p>
                    <div class="success">✅ Your application has been APPROVED!</div>
                    <p>We are delighted to welcome you to EduCenter Academy. Your journey towards excellence begins now!</p>
                    
                    <div class="app-id">
                        <strong>📋 Application ID:</strong> ${applicationId}
                    </div>

                    <div class="next-steps">
                        <h3>🚀 Next Steps:</h3>
                        <ul>
                            <li>Log in to your account to access courses</li>
                            <li>Complete your profile setup</li>
                            <li>Explore available courses and enroll</li>
                            <li>Join our student community</li>
                            <li>Start your learning journey</li>
                        </ul>
                    </div>

                    <div style="text-align: center;">
                        <a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/login" class="cta-button">
                            Access Your Account
                        </a>
                    </div>

                    <p>If you have any questions, please don't hesitate to contact our support team at <a href="mailto:support@educenter.com">support@educenter.com</a>.</p>
                    <p>Best regards,<br><strong>EduCenter Academy Team</strong></p>
                </div>
                <div class="footer">
                    <p>© ${new Date().getFullYear()} EduCenter Academy. All rights reserved.</p>
                    <p>123 Education Street, Learning District, New Delhi - 110001</p>
                </div>
            </div>
        </body>
        </html>
    ` : `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Application Status Update</title>
            <style>
                body { 
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif; 
                    line-height: 1.6; 
                    color: #333; 
                    margin: 0; 
                    padding: 0; 
                    background-color: #f5f5f5;
                }
                .container { 
                    max-width: 600px; 
                    margin: 20px auto; 
                    background: white;
                    border-radius: 12px;
                    overflow: hidden;
                    box-shadow: 0 4px 20px rgba(0,0,0,0.1);
                }
                .header { 
                    background: linear-gradient(135deg, #e74c3c 0%, #c0392b 100%); 
                    color: white; 
                    padding: 40px 30px; 
                    text-align: center; 
                }
                .header h1 { 
                    margin: 0 0 10px 0; 
                    font-size: 28px; 
                    font-weight: 700; 
                }
                .header h2 { 
                    margin: 0; 
                    font-size: 20px; 
                    font-weight: 400; 
                    opacity: 0.9; 
                }
                .content { 
                    padding: 40px 30px; 
                }
                .rejected { 
                    color: #e74c3c; 
                    font-weight: 600; 
                    font-size: 18px; 
                    margin-bottom: 20px;
                    text-align: center;
                }
                .app-id {
                    background: #f8f9fa;
                    padding: 15px;
                    border-radius: 8px;
                    margin: 20px 0;
                    border-left: 4px solid #e74c3c;
                }
                .suggestions {
                    background: #fff3cd;
                    padding: 20px;
                    border-radius: 8px;
                    margin: 20px 0;
                    border-left: 4px solid #ffc107;
                }
                .suggestions h3 {
                    color: #856404;
                    margin-top: 0;
                }
                .suggestions ul {
                    margin: 10px 0;
                    padding-left: 20px;
                }
                .suggestions li {
                    margin: 8px 0;
                }
                .footer { 
                    text-align: center; 
                    padding: 30px; 
                    background: #f8f9fa;
                    color: #666; 
                    font-size: 14px;
                }
                @media (max-width: 600px) {
                    .container { margin: 10px; }
                    .header, .content { padding: 30px 20px; }
                    .header h1 { font-size: 24px; }
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🎓 EduCenter Academy</h1>
                    <h2>Application Status Update</h2>
                </div>
                <div class="content">
                    <p>Dear <strong>${studentName}</strong>,</p>
                    <div class="rejected">❌ We regret to inform you that your application has been rejected.</div>
                    
                    <div class="app-id">
                        <strong>📋 Application ID:</strong> ${applicationId}
                    </div>

                    <p>While we cannot approve your application at this time, we encourage you to consider the following:</p>

                    <div class="suggestions">
                        <h3>💡 Suggestions for Future Applications:</h3>
                        <ul>
                            <li>Review our admission requirements carefully</li>
                            <li>Ensure all required documents are complete</li>
                            <li>Consider improving your qualifications</li>
                            <li>Contact our admissions team for specific guidance</li>
                            <li>Reapply in the next admission cycle</li>
                        </ul>
                    </div>

                    <p>For specific feedback on your application, please contact our admissions team at <a href="mailto:admissions@educenter.com">admissions@educenter.com</a>.</p>
                    <p>Thank you for your interest in EduCenter Academy.</p>
                    <p>Best regards,<br><strong>EduCenter Academy Admissions Team</strong></p>
                </div>
                <div class="footer">
                    <p>© ${new Date().getFullYear()} EduCenter Academy. All rights reserved.</p>
                    <p>123 Education Street, Learning District, New Delhi - 110001</p>
                </div>
            </div>
        </body>
        </html>
    `;

    const mailOptions = {
        from: `"EduCenter Academy" <${process.env.EMAIL_USER}>`,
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
    const subject = '🔐 Password Reset - EduCenter Academy';
    
    const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Password Reset</title>
            <style>
                body { 
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif; 
                    line-height: 1.6; 
                    color: #333; 
                    margin: 0; 
                    padding: 0; 
                    background-color: #f5f5f5;
                }
                .container { 
                    max-width: 600px; 
                    margin: 20px auto; 
                    background: white;
                    border-radius: 12px;
                    overflow: hidden;
                    box-shadow: 0 4px 20px rgba(0,0,0,0.1);
                }
                .header { 
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
                    color: white; 
                    padding: 40px 30px; 
                    text-align: center; 
                }
                .header h1 { 
                    margin: 0 0 10px 0; 
                    font-size: 28px; 
                    font-weight: 700; 
                }
                .header h2 { 
                    margin: 0; 
                    font-size: 20px; 
                    font-weight: 400; 
                    opacity: 0.9; 
                }
                .content { 
                    padding: 40px 30px; 
                }
                .password { 
                    background: #f8f9fa; 
                    padding: 20px; 
                    border-radius: 8px; 
                    font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace; 
                    font-size: 20px; 
                    font-weight: bold; 
                    color: #667eea; 
                    text-align: center; 
                    border: 2px dashed #667eea; 
                    margin: 20px 0;
                    letter-spacing: 2px;
                }
                .warning { 
                    background: #fff3cd; 
                    border: 1px solid #ffeaa7; 
                    padding: 20px; 
                    border-radius: 8px; 
                    margin: 20px 0; 
                    border-left: 4px solid #f39c12;
                }
                .warning h3 {
                    color: #856404;
                    margin-top: 0;
                }
                .warning ul {
                    margin: 10px 0;
                    padding-left: 20px;
                }
                .warning li {
                    margin: 8px 0;
                }
                .footer { 
                    text-align: center; 
                    padding: 30px; 
                    background: #f8f9fa;
                    color: #666; 
                    font-size: 14px;
                }
                .cta-button {
                    display: inline-block;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    padding: 12px 30px;
                    text-decoration: none;
                    border-radius: 6px;
                    font-weight: 600;
                    margin: 20px 0;
                }
                @media (max-width: 600px) {
                    .container { margin: 10px; }
                    .header, .content { padding: 30px 20px; }
                    .header h1 { font-size: 24px; }
                    .password { font-size: 16px; letter-spacing: 1px; }
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🔐 EduCenter Academy</h1>
                    <h2>Password Reset</h2>
                </div>
                <div class="content">
                    <p>Dear <strong>${userName}</strong>,</p>
                    <p>Your password has been successfully reset. Here is your new password:</p>
                    <div class="password">${newPassword}</div>
                    
                    <div class="warning">
                        <h3>⚠️ Important Security Notice:</h3>
                        <ul>
                            <li><strong>Log in immediately</strong> and familiarize yourself with this password</li>
                            <li><strong>Do not share</strong> this password with anyone</li>
                            <li><strong>Keep this email secure</strong> and delete it after use</li>
                            <li><strong>Contact support</strong> if you didn't request this reset</li>
                        </ul>
                    </div>

                    <div style="text-align: center;">
                        <a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/login" class="cta-button">
                            Login to Your Account
                        </a>
                    </div>

                    <p>If you did not request this password reset, please contact our support team immediately at <a href="mailto:support@educenter.com">support@educenter.com</a>.</p>
                    <p>Best regards,<br><strong>EduCenter Academy Security Team</strong></p>
                </div>
                <div class="footer">
                    <p>© ${new Date().getFullYear()} EduCenter Academy. All rights reserved.</p>
                    <p>123 Education Street, Learning District, New Delhi - 110001</p>
                </div>
            </div>
        </body>
        </html>
    `;

    const mailOptions = {
        from: `"EduCenter Academy Security" <${process.env.EMAIL_USER}>`,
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