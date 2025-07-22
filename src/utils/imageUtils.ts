import sharp from 'sharp';

export const generateFileName = (originalName: string, userId: string): string => {
    const extension = originalName.split('.').pop();
    const timestamp = Date.now();
    return `profile_${userId}_${timestamp}.${extension}`;
};