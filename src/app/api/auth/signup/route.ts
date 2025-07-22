import { NextRequest, NextResponse } from 'next/server';
import { SetDocument, hashPassword, GetDocument } from 'src/utils';
import { database } from 'src/libs';
import { UserRole } from 'src/libs/roles';

export async function POST(request: NextRequest) {
    try {
        const data = await request.json();
        
        // Check if user already exists
        const { result: existingUser } = await GetDocument(database.user, data.email);
        if (existingUser) {
            return NextResponse.json(
                { error: 'Account already exists. Please login instead.' },
                { status: 400 }
            );
        }

        // Hash password
        const hashedPassword = await hashPassword(data.password);
        
        const userData = {
            email: data.email,
            name: data.name,
            password: hashedPassword,
            role: UserRole.User,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        await SetDocument(database.user as IndexDbKeysType, userData, data.email);
        
        // Return user data without password
        const { password, ...userWithoutPassword } = userData;
        return NextResponse.json(userWithoutPassword);
    } catch (error) {
        console.error('Sign up error:', error);
        return NextResponse.json(
            { error: 'Sign up failed. Please try again.' },
            { status: 500 }
        );
    }
}