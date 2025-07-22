import { NextRequest, NextResponse } from 'next/server';
import { GetDocument, comparePassword } from 'src/utils';
import { database } from 'src/libs';

export async function POST(request: NextRequest) {
    try {
        const data = await request.json();
        
        const { result, error } = await GetDocument(database.user, data.email);
        if (!result) {
            return NextResponse.json(
                { error: 'Account not found. Please sign up first.' },
                { status: 404 }
            );
        }
        
        if (result.password && await comparePassword(data.password, result.password)) {
            // Remove password from response
            const { password, ...userWithoutPassword } = result;
            return NextResponse.json(userWithoutPassword);
        }
        
        return NextResponse.json(
            { error: 'Invalid password. Please try again.' },
            { status: 401 }
        );
    } catch (error) {
        console.error('Login error:', error);
        return NextResponse.json(
            { error: 'Login failed. Please try again.' },
            { status: 500 }
        );
    }
}