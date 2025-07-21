"use client";
import { Box, Button, Stack, TextField, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { useAppSelector } from 'src/hooks';
import { db } from 'src/config/firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { database } from 'src/libs';

export default function ProfilePage() {
    const user = useAppSelector((state) => state.auth.user);
    const [form, setForm] = useState({
        fullName: user?.name || '',
        phone: user?.phoneNumber || '',
        address: '',
        education: '',
    });
    const [status, setStatus] = useState(user?.applicationStatus || '');
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        setForm((prev) => ({
            ...prev,
            fullName: user?.name || '',
            phone: user?.phoneNumber || '',
        }));
        setStatus(user?.applicationStatus || '');
    }, [user]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            const userDocRef = doc(db, database.user, user.email);
            await updateDoc(userDocRef, {
                ...form,
                applicationStatus: 'pending',
            });
            setStatus('pending');
            setSubmitted(true);
        } catch (err) {
            alert('Failed to submit application.');
        }
        setLoading(false);
    };

    if (!user) {
        return <Typography variant="h6">Please log in to view your profile.</Typography>;
    }

    if (status === 'pending') {
        return <Typography variant="h6">Your application to become a student is pending admin approval.</Typography>;
    }
    if (user.role === 'student') {
        return <Typography variant="h6">You are already a student.</Typography>;
    }

    return (
        <Box sx={{ maxWidth: 500, mx: 'auto', mt: 6, p: 3, bgcolor: '#fff', borderRadius: 2, boxShadow: 2 }}>
            <Typography variant="h4" mb={2}>Profile</Typography>
            <Stack spacing={2}>
                <TextField label="Full Name" name="fullName" value={form.fullName} onChange={handleChange} fullWidth />
                <TextField label="Phone" name="phone" value={form.phone} onChange={handleChange} fullWidth />
                <TextField label="Address" name="address" value={form.address} onChange={handleChange} fullWidth />
                <TextField label="Education" name="education" value={form.education} onChange={handleChange} fullWidth />
                <Button variant="contained" onClick={handleSubmit} disabled={loading}>
                    {loading ? 'Submitting...' : 'Submit Application to Become Student'}
                </Button>
                {submitted && <Typography color="success.main">Application submitted!</Typography>}
            </Stack>
        </Box>
    );
} 