'use client';
import { Box, Typography, IconButton, Card, CardContent, Avatar, Chip, Grid, Stack, Button } from '@mui/material';
import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector, useNotification } from 'src/hooks';
import { GetApplications, ApproveApplication, RejectApplication } from 'src/store/application';
import { CheckCircle, Cancel, Person, Email, Phone, LocationOn } from '@mui/icons-material';
import { GetFile } from 'src/utils';

const AdminApplicationsPage = () => {
    const applications = useAppSelector((state) => state.application.applications);
    const loading = useAppSelector((state) => state.application.loading);
    const dispatch = useAppDispatch();
    const showNotification = useNotification();
    const [photoUrls, setPhotoUrls] = useState<{ [key: string]: string }>({});

    useEffect(() => {
        dispatch(GetApplications());
    }, [dispatch]);

    useEffect(() => {
        // Load photo URLs
        applications.forEach(async (app) => {
            if (app.photo && !photoUrls[app.uuid]) {
                const url = await GetFile(app.photo);
                setPhotoUrls(prev => ({ ...prev, [app.uuid]: url }));
            }
        });
    }, [applications]);

    const handleApprove = async (application: any) => {
        try {
            await dispatch(ApproveApplication(application));
            showNotification('Application approved successfully!', 'success');
        } catch (error) {
            showNotification('Failed to approve application', 'error');
        }
    };

    const handleReject = async (application: any) => {
        try {
            await dispatch(RejectApplication(application));
            showNotification('Application rejected', 'info');
        } catch (error) {
            showNotification('Failed to reject application', 'error');
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'approved': return 'success';
            case 'rejected': return 'error';
            case 'pending': return 'warning';
            default: return 'default';
        }
    };

    const pendingApplications = applications.filter(app => app.status === 'pending');

    return (
        <Box sx={{ p: { xs: 2, md: 4 } }}>
            <Typography variant="h4" sx={{ mb: 4, textAlign: 'center' }}>
                Student Applications
            </Typography>
            
            {/* Summary Cards */}
            <Grid container spacing={2} sx={{ mb: 4 }}>
                <Grid item xs={12} sm={4}>
                    <Card sx={{ textAlign: 'center', bgcolor: 'warning.50' }}>
                        <CardContent>
                            <Typography variant="h4" color="warning.main">
                                {pendingApplications.length}
                            </Typography>
                            <Typography variant="body2">Pending</Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={4}>
                    <Card sx={{ textAlign: 'center', bgcolor: 'success.50' }}>
                        <CardContent>
                            <Typography variant="h4" color="success.main">
                                {applications.filter(app => app.status === 'approved').length}
                            </Typography>
                            <Typography variant="body2">Approved</Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={4}>
                    <Card sx={{ textAlign: 'center', bgcolor: 'error.50' }}>
                        <CardContent>
                            <Typography variant="h4" color="error.main">
                                {applications.filter(app => app.status === 'rejected').length}
                            </Typography>
                            <Typography variant="body2">Rejected</Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Applications List */}
            {applications.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                    <Person sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
                    <Typography variant="h6" color="text.secondary">
                        No applications found
                    </Typography>
                </Box>
            ) : (
                <Grid container spacing={3}>
                    {applications.map((app) => (
                        <Grid item xs={12} md={6} lg={4} key={app.uuid}>
                            <Card 
                                elevation={2}
                                sx={{ 
                                    height: '100%',
                                    transition: 'transform 0.2s',
                                    '&:hover': { transform: 'translateY(-4px)' }
                                }}
                            >
                                <CardContent sx={{ p: 3 }}>
                                    {/* Header */}
                                    <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
                                        <Avatar 
                                            src={photoUrls[app.uuid]} 
                                            sx={{ width: 60, height: 60 }}
                                        >
                                            {app.studentName?.[0]?.toUpperCase()}
                                        </Avatar>
                                        <Box sx={{ flex: 1 }}>
                                            <Typography variant="h6" noWrap>
                                                {app.studentName}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                {app.uuid}
                                            </Typography>
                                        </Box>
                                        <Chip 
                                            label={app.status} 
                                            color={getStatusColor(app.status) as any}
                                            size="small"
                                        />
                                    </Stack>

                                    {/* Details */}
                                    <Stack spacing={1} sx={{ mb: 3 }}>
                                        <Stack direction="row" alignItems="center" spacing={1}>
                                            <Email sx={{ fontSize: 16, color: 'text.secondary' }} />
                                            <Typography variant="body2" noWrap>
                                                {app.email}
                                            </Typography>
                                        </Stack>
                                        <Stack direction="row" alignItems="center" spacing={1}>
                                            <Phone sx={{ fontSize: 16, color: 'text.secondary' }} />
                                            <Typography variant="body2">
                                                {app.phone}
                                            </Typography>
                                        </Stack>
                                        <Stack direction="row" alignItems="center" spacing={1}>
                                            <LocationOn sx={{ fontSize: 16, color: 'text.secondary' }} />
                                            <Typography variant="body2" noWrap>
                                                {app.district}, {app.state}
                                            </Typography>
                                        </Stack>
                                        <Typography variant="body2" color="text.secondary">
                                            <strong>Father:</strong> {app.fatherName}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            <strong>Category:</strong> {app.category?.toUpperCase()}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            <strong>Qualification:</strong> {app.qualification}
                                        </Typography>
                                    </Stack>

                                    {/* Actions */}
                                    {app.status === 'pending' && (
                                        <Stack direction="row" spacing={1}>
                                            <Button
                                                variant="contained"
                                                color="success"
                                                size="small"
                                                startIcon={<CheckCircle />}
                                                onClick={() => handleApprove(app)}
                                                sx={{ flex: 1 }}
                                            >
                                                Approve
                                            </Button>
                                            <Button
                                                variant="outlined"
                                                color="error"
                                                size="small"
                                                startIcon={<Cancel />}
                                                onClick={() => handleReject(app)}
                                                sx={{ flex: 1 }}
                                            >
                                                Reject
                                            </Button>
                                        </Stack>
                                    )}

                                    {app.status !== 'pending' && (
                                        <Typography variant="caption" color="text.secondary" sx={{ textAlign: 'center', display: 'block' }}>
                                            {app.status === 'approved' ? `Approved on ${new Date(app.approvedAt).toLocaleDateString()}` : 
                                             app.status === 'rejected' ? `Rejected on ${new Date(app.rejectedAt).toLocaleDateString()}` : ''}
                                        </Typography>
                                    )}
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            )}
        </Box>
    );
};

export default AdminApplicationsPage;

                ) : (
                    pendingApplications.map((app) => (
                        <Box key={app.id} sx={{ mb: 2, p: 2, border: '1px solid #eee', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <Box>
                                <Typography variant="subtitle1">User: {app.email}</Typography>
                                <Typography variant="subtitle2">Name: {app.fullName}</Typography>
                                <Typography variant="body2">Phone: {app.phone}</Typography>
                                <Typography variant="body2">Address: {app.address}</Typography>
                                <Typography variant="body2">Education: {app.education}</Typography>
                            </Box>
                            <Box>
                                <IconButton color="success" onClick={async () => {
                                    const userDocRef = doc(db, 'user', app.email);
                                    await updateDoc(userDocRef, { role: UserRole.Student, applicationStatus: 'approved' });
                                    setPendingApplications(pendingApplications.filter(u => u.id !== app.id));
                                    showNotification('Student application approved!', 'success');
                                }}>
                                    <Add />
                                </IconButton>
                                <IconButton color="error" onClick={async () => {
                                    const userDocRef = doc(db, 'user', app.email);
                                    await updateDoc(userDocRef, { applicationStatus: 'rejected' });
                                    setPendingApplications(pendingApplications.filter(u => u.id !== app.id));
                                    showNotification('Student application rejected.', 'info');
                                }}>
                                    <Refresh />
                                </IconButton>
                            </Box>
                        </Box>
                    ))
                )}
            </Box>
        </Box>
    );
};

export default AdminApplicationsPage; 