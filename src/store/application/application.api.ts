import { createAsyncThunk } from '@reduxjs/toolkit';
import { database, indexDbKeys } from 'src/libs';
import { GetDocuments, SetDocument, addIndexValue, getIndexValue, GetDocument } from 'src/utils';
import { sendApplicationStatusEmail } from 'src/utils/email';
import { UserRole } from 'src/libs/roles';

export const GetApplications = createAsyncThunk('application/getApplications', async () => {
    const { result, error } = await GetDocuments(database.application);
    if (error) throw error;
    return result;
});

export const SubmitApplication = createAsyncThunk('application/submitApplication', async (data: any) => {
    const currentYear = new Date().getFullYear();
    const indexKey = indexDbKeys[database.application as keyof typeof indexDbKeys];
    const { result: index } = await getIndexValue(indexKey);
    const uuid = `APP${currentYear}${String(index + 1).padStart(4, '0')}`;
    const createdAt = new Date().toISOString();
    
    const applicationData = {
        ...data,
        uuid,
        createdAt,
        status: 'pending',
        submittedBy: 'user'
    };
    
    const result = await SetDocument(database.application as IndexDbKeysType, applicationData, uuid);
    await addIndexValue(indexKey);
    return result;
});

export const AdminSubmitApplication = createAsyncThunk('application/adminSubmitApplication', async (data: any) => {
    const currentYear = new Date().getFullYear();
    const indexKey = indexDbKeys[database.application as keyof typeof indexDbKeys];
    const { result: index } = await getIndexValue(indexKey);
    const uuid = `APP${currentYear}${String(index + 1).padStart(4, '0')}`;
    const createdAt = new Date().toISOString();
    
    const applicationData = {
        ...data,
        uuid,
        createdAt,
        status: 'pending',
        submittedBy: 'admin'
    };
    
    const result = await SetDocument(database.application as IndexDbKeysType, applicationData, uuid);
    await addIndexValue(indexKey);
    return result;
});

export const ApproveApplication = createAsyncThunk('application/approveApplication', async (application: any) => {
    // Update application status
    const updatedApplication = { ...application, status: 'approved', approvedAt: new Date().toISOString() };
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
    await sendApplicationStatusEmail(
        application.email,
        application.studentName,
        'approved',
        application.uuid
    );
    
    return updatedApplication;
});

export const RejectApplication = createAsyncThunk('application/rejectApplication', async (application: any) => {
    const updatedApplication = { ...application, status: 'rejected', rejectedAt: new Date().toISOString() };
    await SetDocument(database.application as IndexDbKeysType, updatedApplication, application.uuid);
    
    // Send rejection email
    await sendApplicationStatusEmail(
        application.email,
        application.studentName,
        'rejected',
        application.uuid
    );
    
    return updatedApplication;
});