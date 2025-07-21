'use client';
import { Box, Typography } from '@mui/material';
import { useAppSelector, useAppDispatch, useNotification } from 'src/hooks';
import { useEffect } from 'react';
import { GetEnrollment, ApproveEnrollment, RejectEnrollment } from 'src/store';
import { Add, Refresh } from '@mui/icons-material';

const AdminEnrollmentsPage = () => {
    const enrollments = useAppSelector((state) => state.enrollment.enrollments);
    const services = useAppSelector((state) => state.courses.courses);
    const dispatch = useAppDispatch();
    const showNotification = useNotification();

    useEffect(() => {
        dispatch(GetEnrollment());
    }, [dispatch]);

    return (
        <Box sx={{ padding: '30px' }}>
            <Typography variant="h4" sx={{ mb: 4 }}>Pending Enrollments</Typography>
            <Box>
                {enrollments.filter(e => e.status === 'pending').length === 0 ? (
                    <Typography variant="body1">No pending enrollments.</Typography>
                ) : (
                    enrollments.filter(e => e.status === 'pending').map((enrollment) => {
                        const course = services.find(c => c.uuid === enrollment.courseId);
                        return (
                            <Box key={enrollment.uuid} sx={{ mb: 2, p: 2, border: '1px solid #eee', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <Box>
                                    <Typography variant="subtitle1">User: {enrollment.userId}</Typography>
                                    <Typography variant="subtitle2">Course: {course?.name || enrollment.courseId}</Typography>
                                    <Typography variant="caption">Enrolled At: {enrollment.enrolledAt}</Typography>
                                </Box>
                                <Box>
                                    <Refresh color="success" onClick={async () => {
                                        await dispatch(ApproveEnrollment(enrollment));
                                        showNotification('Enrollment approved!', 'success');
                                    }} sx={{ cursor: 'pointer', mr: 1 }} />
                                    <Add color="error" onClick={async () => {
                                        await dispatch(RejectEnrollment(enrollment));
                                        showNotification('Enrollment rejected!', 'info');
                                    }} sx={{ cursor: 'pointer' }} />
                                </Box>
                            </Box>
                        );
                    })
                )}
            </Box>
        </Box>
    );
};

export default AdminEnrollmentsPage; 