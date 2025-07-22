import { NextRequest, NextResponse } from 'next/server';
import { SetDocument } from 'src/utils';
import { database } from 'src/libs';
import { sendApplicationStatusEmail } from 'src/lib/server-actions/email';

export async function POST(request: NextRequest) {
    try {
        const application = await request.json();
        
        const updatedApplication = { 
            ...application, 
            status: 'rejected', 
            rejectedAt: new Date().toISOString() 
        };
        await SetDocument(database.application as IndexDbKeysType, updatedApplication, application.uuid);
        
        // Send rejection email
        const emailResult = await sendApplicationStatusEmail(
            application.email,
            application.studentName,
            'rejected',
            application.uuid
        );
        
        if (!emailResult.success) {
            console.error('Failed to send rejection email:', emailResult.error);
        }
        
        return NextResponse.json(updatedApplication);
    } catch (error) {
        console.error('Application rejection error:', error);
        return NextResponse.json(
            { error: 'Failed to reject application. Please try again.' },
            { status: 500 }
        );
    }
}