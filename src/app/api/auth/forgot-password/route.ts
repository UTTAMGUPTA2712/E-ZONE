import { NextRequest, NextResponse } from 'next/server';
import { GetDocument, SetDocument, generateRandomPassword, hashPassword } from 'src/utils';
import { database } from 'src/libs';
import { sendPasswordResetEmail } from 'src/lib/server-actions/email';

export async function POST(request: NextRequest) {
    try {
        const { email } = await request.json();

        const { result: user } = await GetDocument(database.user, email);
        if (!user) {
            return NextResponse.json(
                { error: 'Account not found with this email address.' },
                { status: 404 }
            );
        }

        // Generate new password
        const newPassword = generateRandomPassword();
        const hashedPassword = await hashPassword(newPassword);
        console.log("--------------------------------");
        console.log('User: ', user);
        console.log('New Password: ', newPassword);
        console.log("--------------------------------");
        // Update user password
        const updatedUser = {
            ...user,
            password: hashedPassword,
            passwordResetAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        await SetDocument(database.user as IndexDbKeysType, updatedUser, email);

        // Send email with new password
        const emailResult = await sendPasswordResetEmail(email, newPassword, user.name || user.email);

        if (!emailResult.success) {
            return NextResponse.json(
                { error: 'Failed to send reset email. Please try again.' },
                { status: 500 }
            );
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Password reset error:', error);
        return NextResponse.json(
            { error: 'Password reset failed. Please try again.' },
            { status: 500 }
        );
    }
}