import { NextRequest, NextResponse } from 'next/server';
import { SetDocument, addIndexValue, getIndexValue } from 'src/utils';
import { database, indexDbKeys } from 'src/libs';

export async function POST(request: NextRequest) {
    try {
        const data = await request.json();
        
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
        
        return NextResponse.json(result);
    } catch (error) {
        console.error('Admin application submission error:', error);
        return NextResponse.json(
            { error: 'Failed to submit application. Please try again.' },
            { status: 500 }
        );
    }
}