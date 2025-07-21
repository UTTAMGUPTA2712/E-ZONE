/* eslint-disable react/jsx-indent */
import { Box, Paper, Typography, Container, Grid, Card, CardContent, Divider, Avatar, Stack } from '@mui/material';
import './About.styles.scss';
import Image from 'next/image';

const team = [
    { name: 'Amit Sharma', role: 'Founder & CEO', img: '/images/studentOne.png' },
    { name: 'Priya Verma', role: 'Head of Academics', img: '/images/studentTwo.png' },
    { name: 'Rahul Singh', role: 'Lead Developer', img: '/images/studentThree.png' },
];

const AboutPage = () => (
    <Container maxWidth="md" className="aboutpage" sx={{  }}>
        <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
            <Typography variant="h3" align="center" gutterBottom fontWeight={700}>
                About E-Zone
            </Typography>
            <Typography variant="h6" align="center" color="text.secondary" sx={{ mb: 4 }}>
                Empowering Digital Learning for Everyone
            </Typography>
            <Divider sx={{ mb: 4 }} />
            <Grid container spacing={4}>
                <Grid item xs={12} md={6}>
                    <Card elevation={2} sx={{ height: '100%' }}>
                        <CardContent>
                            <Typography variant="h5" gutterBottom fontWeight={600}>
                                Our Mission
                            </Typography>
                            <Typography variant="body1">
                                To inspire and empower students to achieve excellence through quality education, innovative teaching, and a supportive environment.
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} md={6}>
                    <Card elevation={2} sx={{ height: '100%' }}>
                        <CardContent>
                            <Typography variant="h5" gutterBottom fontWeight={600}>
                                Our Vision
                            </Typography>
                            <Typography variant="body1">
                                To be a leading academy recognized for transforming lives and shaping the future of education.
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12}>
                    <Card elevation={2} sx={{ display: 'flex', alignItems: 'center', p: 2 }}>
                        <Box sx={{ flex: 1 }}>
                            <Typography variant="h5" gutterBottom fontWeight={600}>
                                Visit Us
                            </Typography>
                            <Typography variant="body2" sx={{ mb: 1 }}>
                                123 Academy Road, City, State, 123456
                            </Typography>
                            <a href="https://www.google.com/maps/search/?api=1&query=28.696104027778,77.303871138889" target="_blank" rel="noopener noreferrer">
                                <Typography variant="body2" color="primary" sx={{ textDecoration: 'underline', cursor: 'pointer' }}>
                                    View on Google Maps
                                </Typography>
                            </a>
                        </Box>
                        <Box sx={{ ml: 4 }}>
                            <Image width={100} height={100} src="/images/map.png" alt="Address to the Academy" />
                        </Box>
                    </Card>
                </Grid>
                <Grid item xs={12}>
                    <Card elevation={2} sx={{ p: 3 }}>
                        <Typography variant="h5" gutterBottom fontWeight={600} align="center">
                            Meet Our Team
                        </Typography>
                        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={4} justifyContent="center" alignItems="center" sx={{ mt: 2 }}>
                            {team.map(member => (
                                <Box key={member.name} sx={{ textAlign: 'center' }}>
                                    <Avatar src={member.img} alt={member.name} sx={{ width: 80, height: 80, mx: 'auto', mb: 1 }} />
                                    <Typography variant="subtitle1" fontWeight={600}>{member.name}</Typography>
                                    <Typography variant="body2" color="text.secondary">{member.role}</Typography>
                                </Box>
                            ))}
                        </Stack>
                    </Card>
                </Grid>
            </Grid>
        </Paper>
    </Container>
);

export default AboutPage;
