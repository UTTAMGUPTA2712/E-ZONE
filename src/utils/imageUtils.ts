import sharp from 'sharp';

export const compressImage = async (file: File): Promise<Buffer> => {
    const buffer = Buffer.from(await file.arrayBuffer());
    
    return await sharp(buffer)
        .resize(400, 400, { 
            fit: 'cover',
            position: 'center'
        })
        .jpeg({ 
            quality: 80,
            progressive: true
        })
        .toBuffer();
};

export const generateFileName = (originalName: string, userId: string): string => {
    const extension = originalName.split('.').pop();
    const timestamp = Date.now();
    return `profile_${userId}_${timestamp}.${extension}`;
};