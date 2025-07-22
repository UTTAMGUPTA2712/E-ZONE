/* eslint-disable react/jsx-indent */
import { Box, Paper, Typography, Container, Grid, Card, CardContent, Divider, Avatar, Stack, useTheme, useMediaQuery } from '@mui/material';
import { School, EmojiEvents, Group, TrendingUp } from '@mui/icons-material';
import './About.styles.scss';
import Image from 'next/image';

const team = [
    { name: 'Amit Sharma', role: 'Founder & CEO', img: '/images/studentOne.png' },
    { name: 'Priya Verma', role: 'Head of Academics', img: '/images/studentTwo.png' },
    { name: 'Rahul Singh', role: 'Lead Developer', img: '/images/studentThree.png' },
];

const stats = [
    { icon: <School />, number: '500+', label: 'Students Enrolled' },
    { icon: <EmojiEvents />, number: '50+', label: 'Courses Available' },
    { icon: <Group />, number: '25+', label: 'Expert Instructors' },
    { icon: <TrendingUp />, number: '95%', label: 'Success Rate' },
];

const AboutPage = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    return (
        <Box sx={{ pt: { xs: 8, md: 10 }, pb: 4, minHeight: '100vh', bgcolor: 'grey.50' }}>
            <Container maxWidth="lg">
                {/* Hero Section */}
                <Box sx={{ textAlign: 'center', mb: 8 }}>
                    <Typography 
                        variant={isMobile ? "h3" : "h2"} 
                        gutterBottom 
                        fontWeight={700}
                        sx={{ 
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            backgroundClip: 'text',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            mb: 2
                        }}
                    >
                        About EduCenter
                    </Typography>
                    <Typography 
                        variant={isMobile ? "h6" : "h5"} 
                        color="text.secondary" 
                        sx={{ mb: 4, maxWidth: 600, mx: 'auto' }}
                    >
                        Empowering Digital Learning for Everyone, Everywhere
                    </Typography>
                </Box>

                {/* Stats Section */}
                <Grid container spacing={3} sx={{ mb: 8 }}>
                    {stats.map((stat, index) => (
                        <Grid item xs={6} md={3} key={index}>
                            <Card 
                                elevation={0}
                                sx={{ 
                                    textAlign: 'center', 
                                    p: 3, 
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    color: 'white',
                                    borderRadius: 3,
                                    height: '100%'
                                }}
                            >
                                <Box sx={{ mb: 2, opacity: 0.9 }}>
                                    {stat.icon}
                                </Box>
                                <Typography variant="h4" fontWeight={700} sx={{ mb: 1 }}>
                                    {stat.number}
                                </Typography>
                                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                                    {stat.label}
                                </Typography>
                            </Card>
                        </Grid>
                    ))}
                </Grid>

                {/* Mission & Vision */}
                <Grid container spacing={4} sx={{ mb: 8 }}>
                    <Grid item xs={12} md={6}>
                        <Card 
                            elevation={0} 
                            sx={{ 
                                height: '100%', 
                                p: 4, 
                                borderRadius: 3,
                                background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                                color: 'white'
                            }}
                        >
                            <Typography variant="h5" gutterBottom fontWeight={600}>
                                Our Mission
                            </Typography>
                            <Typography variant="body1" sx={{ lineHeight: 1.7, opacity: 0.95 }}>
                                To democratize quality education by providing accessible, innovative, and 
                                engaging learning experiences that empower students to achieve their full 
                                potential and succeed in an ever-evolving digital world.
                            </Typography>
                        </Card>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Card 
                            elevation={0} 
                            sx={{ 
                                height: '100%', 
                                p: 4, 
                                borderRadius: 3,
                                background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                                color: 'white'
                            }}
                        >
                            <Typography variant="h5" gutterBottom fontWeight={600}>
                                Our Vision
                            </Typography>
                            <Typography variant="body1" sx={{ lineHeight: 1.7, opacity: 0.95 }}>
                                To be the leading educational platform that transforms lives through 
                                technology-enhanced learning, creating a global community of lifelong 
                                learners and innovators.
                            </Typography>
                        </Card>
                    </Grid>
                </Grid>

                {/* Location Card */}
                <Card elevation={0} sx={{ mb: 8, borderRadius: 3, overflow: 'hidden' }}>
                    <Grid container>
                        <Grid item xs={12} md={8}>
                            <CardContent sx={{ p: 4 }}>
                                <Typography variant="h5" gutterBottom fontWeight={600}>
                                    Visit Our Campus
                                </Typography>
                                <Typography variant="body1" sx={{ mb: 2, color: 'text.secondary' }}>
                                    123 Education Street, Learning District
                                </Typography>
                                <Typography variant="body1" sx={{ mb: 2, color: 'text.secondary' }}>
                                    New Delhi, India - 110001
                                </Typography>
                                <Typography variant="body2" color="primary" sx={{ cursor: 'pointer' }}>
                                    <a 
                                        href="https://www.google.com/maps/search/?api=1&query=28.696104027778,77.303871138889" 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        style={{ textDecoration: 'none', color: 'inherit' }}
                                    >
                                        📍 View on Google Maps
                                    </a>
                                </Typography>
                            </CardContent>
                        </Grid>
                        <Grid item xs={12} md={4}>
                            <Box sx={{ p: 4, display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                                <Image 
                                    width={150} 
                                    height={150} 
                                    src="/images/map.png" 
                                    alt="Campus Location" 
                                    style={{ borderRadius: '12px' }}
                                />
                            </Box>
                        </Grid>
                    </Grid>
                </Card>

                {/* Team Section */}
                <Card elevation={0} sx={{ p: 4, borderRadius: 3, background: 'white' }}>
                    <Typography variant="h5" gutterBottom fontWeight={600} align="center" sx={{ mb: 4 }}>
                        Meet Our Leadership Team
                    </Typography>
                    <Grid container spacing={4} justifyContent="center">
                        {team.map((member, index) => (
                            <Grid item xs={12} sm={6} md={4} key={member.name}>
                                <Box sx={{ textAlign: 'center' }}>
                                    <Avatar 
                                        src={member.img} 
                                        alt={member.name} 
                                        sx={{ 
                                            width: 120, 
                                            height: 120, 
                                            mx: 'auto', 
                                            mb: 2,
                                            border: '4px solid',
                                            borderColor: index === 0 ? '#667eea' : index === 1 ? '#f093fb' : '#4facfe'
                                        }} 
                                    />
                                    <Typography variant="h6" fontWeight={600} sx={{ mb: 1 }}>
                                        {member.name}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {member.role}
                                    </Typography>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Card>
            </Container>
        </Box>
    );
};

export default AboutPage;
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
