'use client';
import { Box, Typography, Card, CardContent } from '@mui/material';
import { useRef, useState } from 'react';
import { FormComponent, AttachDocument } from 'src/components';
import { useAppDispatch, useNotification } from 'src/hooks';
import { studentAdmissionFields } from 'src/libs';
import { AdminSubmitApplication } from 'src/store/application';
import { indiaStates } from 'src/libs/india';
import { compressImage, generateFileName, SaveFile } from 'src/utils';
import { School } from '@mui/icons-material';

const AdminRegisterStudentPage = () => {
    const [loading, setLoading] = useState(false);
    const formRef = useRef<FormHandle | null>(null);
    const [formData, setFormData] = useState({});
    const [attachedPhotos, setAttachedPhotos] = useState<File[]>([]);
    const dispatch = useAppDispatch();
    const showNotification = useNotification();

    // Update state options in application fields
    const updatedApplicationFields = studentAdmissionFields.map(field => {
        if (field.name === 'state') {
            return {
                ...field,
                option: indiaStates.map(state => ({ value: state.value, label: state.label }))
            };
        }
        return field;
    });

    const handleSubmit = async (data: any) => {
        try {
            setLoading(true);
            
            if (attachedPhotos.length === 0) {
                throw new Error('Please upload a photo');
            }

            // Compress and upload photo
            const photo = attachedPhotos[0];
            const compressedImage = await compressImage(photo);
            const fileName = generateFileName(photo.name, data.email);
            
            // Convert buffer to File for upload
            const compressedFile = new File([compressedImage], fileName, { type: 'image/jpeg' });
            await SaveFile(`applications/${fileName}`, compressedFile);

            const applicationData = {
                ...data,
                photo: `applications/${fileName}`
            };

            const result = await dispatch(AdminSubmitApplication(applicationData));
            if (AdminSubmitApplication.rejected.match(result)) {
                throw new Error(result.payload as string);
            }
            formRef.current?.resetForm();
            setFormData({});
            setAttachedPhotos([]);
            showNotification('Student application registered successfully!', 'success');
        } catch (error: any) {
            showNotification(error?.message as string, 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{ p: { xs: 2, md: 4 } }}>
            <Box sx={{ textAlign: 'center', mb: 4 }}>
                <School sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
                <Typography variant="h4" gutterBottom>
                    Register New Student
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    Register a student application on behalf of the applicant
                </Typography>
            </Box>

            <Card sx={{ maxWidth: 1000, mx: 'auto' }}>
                <CardContent sx={{ p: 4 }}>
                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 300px' }, gap: 4 }}>
                        <FormComponent
                            sx={{ width: '100%' }}
                            fields={updatedApplicationFields.filter(field => field.name !== 'photo')}
                            formData={formData}
                            setformData={setFormData}
                            ref={formRef}
                            showButton={false}
                        />
                        <Box>
                            <Typography variant="subtitle1" gutterBottom>
                                Upload Photo *
                            </Typography>
                            <AttachDocument
                                maxImages={1}
                                design="card"
                                cardShape="square"
                                removable
                                attachDocument={attachedPhotos}
                                setAttachDocument={setAttachedPhotos}
                            />
                        </Box>
                    </Box>
                    <Box sx={{ mt: 4, textAlign: 'center' }}>
                        <button
                            onClick={() => {
                                const data = formRef.current?.submitForm();
                                if (data) handleSubmit(data);
                            }}
                            disabled={loading}
                            style={{
                                backgroundColor: '#1976d2',
                                color: 'white',
                                border: 'none',
                                padding: '12px 32px',
                                borderRadius: '8px',
                                fontSize: '16px',
                                fontWeight: 600,
                                cursor: loading ? 'not-allowed' : 'pointer',
                                opacity: loading ? 0.6 : 1
                            }}
                        >
                            {loading ? 'Registering...' : 'Register Student'}
                        </button>
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
};

export default AdminRegisterStudentPage;
