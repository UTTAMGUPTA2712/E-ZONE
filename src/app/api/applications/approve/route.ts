import { NextRequest, NextResponse } from 'next/server';
import { SetDocument, GetDocument } from 'src/utils';
import { database } from 'src/libs';
import { UserRole } from 'src/libs/roles';
import { sendApplicationStatusEmail } from 'src/lib/server-actions/email';

export async function POST(request: NextRequest) {
    try {
        const application = await request.json();
        
        // Update application status
        const updatedApplication = { 
            ...application, 
            status: 'approved', 
            approvedAt: new Date().toISOString() 
        };
        await SetDocument(database.application as IndexDbKeysType, updatedApplication, application.uuid);
        
        // Check if user exists
        const { result: existingUser } = await GetDocument(database.user, application.email);
        
        const userData = {
            email: application.email,
            name: application.studentName,
            role: UserRole.Student,
            applicationId: application.uuid,
            profile: {
                studentName: application.studentName,
                fatherName: application.fatherName,
                motherName: application.motherName,
                dob: application.dob,
                gender: application.gender,
                qualification: application.qualification,
                category: application.category,
                state: application.state,
                district: application.district,
                address: application.address,
                pincode: application.pincode,
                phone: application.phone,
                photo: application.photo
            },
            createdAt: existingUser?.createdAt || new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        
        // Create or update user
        await SetDocument(database.user as IndexDbKeysType, userData, application.email);
        
        // Send approval email
        const emailResult = await sendApplicationStatusEmail(
            application.email,
            application.studentName,
            'approved',
            application.uuid
        );
        
        if (!emailResult.success) {
            console.error('Failed to send approval email:', emailResult.error);
        }
        
        return NextResponse.json(updatedApplication);
    } catch (error) {
        console.error('Application approval error:', error);
        return NextResponse.json(
            { error: 'Failed to approve application. Please try again.' },
            { status: 500 }
        );
    }
}