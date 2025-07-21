'use client';
import { Box, Typography, IconButton } from '@mui/material';
import { useEffect, useState } from 'react';
import { collection, getDocs, doc, updateDoc } from 'firebase/firestore';
import { db } from 'src/config/firebase';
import { UserRole } from 'src/libs/roles';
import { Add, Refresh } from '@mui/icons-material';
import { useNotification } from 'src/hooks';

const AdminApplicationsPage = () => {
    const [pendingApplications, setPendingApplications] = useState<Array<{ id: string; email: string; fullName?: string; phone?: string; address?: string; education?: string; applicationStatus?: string; }>>([]);
    const showNotification = useNotification();

    useEffect(() => {
        const fetchPendingApplications = async () => {
            const usersRef = collection(db, 'user');
            const snapshot = await getDocs(usersRef);
            const pending = snapshot.docs
                .map(docSnap => ({ id: docSnap.id, ...(docSnap.data() as any) }))
                .filter(user => user && user.applicationStatus === 'pending' && user.email)
                .map(user => ({
                    id: user.id,
                    email: user.email,
                    fullName: user.fullName || '',
                    phone: user.phone || '',
                    address: user.address || '',
                    education: user.education || '',
                    applicationStatus: user.applicationStatus
                }));
            setPendingApplications(pending);
        };
        fetchPendingApplications();
    }, []);

    return (
        <Box sx={{ padding: '30px' }}>
            <Typography variant="h4" sx={{ mb: 4 }}>Pending Student Applications</Typography>
            <Box>
                {pendingApplications.length === 0 ? (
                    <Typography variant="body1">No pending student applications.</Typography>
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