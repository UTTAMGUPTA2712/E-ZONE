import { Instagram, LinkedIn, Google, School, Email, Phone, LocationOn } from '@mui/icons-material';
import { Box, Container, Grid, IconButton, Link, Stack, Typography, useTheme, useMediaQuery } from '@mui/material';

export const Footer = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    return (
        <Box sx={{ 
            background: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)', 
            color: '#ecf0f1', 
            py: { xs: 4, md: 6 }, 
            mt: 8 
        }} component="footer">
            <Container maxWidth="lg">
                <Grid container spacing={{ xs: 3, md: 4 }}>
                    <Grid item xs={12} md={4}>
                        <Stack direction="row" alignItems="center" sx={{ mb: 2 }}>
                            <School sx={{ mr: 1, color: '#3498db' }} />
                            <Typography variant="h6" fontWeight={700}>EduCenter</Typography>
                        </Stack>
                        <Typography variant="body2" sx={{ color: '#bdc3c7', mb: 3, lineHeight: 1.6 }}>
                            Transforming education through innovative technology and expert instruction. 
                            Join thousands of learners on their journey to success.
                        </Typography>
                        <Stack direction="row" spacing={1}>
                            <IconButton 
                                size="small"
                                sx={{ 
                                    color: '#ecf0f1',
                                    backgroundColor: 'rgba(52, 152, 219, 0.2)',
                                    '&:hover': { backgroundColor: '#3498db', transform: 'translateY(-2px)' }
                                }}
                                onClick={() => window.open('https://www.instagram.com/', '_blank')}
                            >
                                <Instagram fontSize="small" />
                            </IconButton>
                            <IconButton 
                                size="small"
                                sx={{ 
                                    color: '#ecf0f1',
                                    backgroundColor: 'rgba(52, 152, 219, 0.2)',
                                    '&:hover': { backgroundColor: '#3498db', transform: 'translateY(-2px)' }
                                }}
                                onClick={() => window.open('https://www.linkedin.com/', '_blank')}
                            >
                                <LinkedIn fontSize="small" />
                            </IconButton>
                            <IconButton 
                                size="small"
                                sx={{ 
                                    color: '#ecf0f1',
                                    backgroundColor: 'rgba(52, 152, 219, 0.2)',
                                    '&:hover': { backgroundColor: '#3498db', transform: 'translateY(-2px)' }
                                }}
                                onClick={() => window.open('https://www.google.com/', '_blank')}
                            >
                                <Google fontSize="small" />
                            </IconButton>
                        </Stack>
                    </Grid>
                    
                    <Grid item xs={12} sm={6} md={2}>
                        <Typography variant="subtitle1" gutterBottom fontWeight={600} sx={{ color: '#3498db', mb: 2 }}>
                            Quick Links
                        </Typography>
                        <Stack spacing={1.5}>
                            <Link href="/about" color="inherit" underline="hover" sx={{ '&:hover': { color: '#3498db' } }}>
                                About Us
                            </Link>
                            <Link href="/courses" color="inherit" underline="hover" sx={{ '&:hover': { color: '#3498db' } }}>
                                Our Courses
                            </Link>
                            <Link href="/register" color="inherit" underline="hover" sx={{ '&:hover': { color: '#3498db' } }}>
                                Join Us
                            </Link>
                        </Stack>
                    </Grid>
                    
                    <Grid item xs={12} sm={6} md={2}>
                        <Typography variant="subtitle1" gutterBottom fontWeight={600} sx={{ color: '#3498db', mb: 2 }}>
                            Learning
                        </Typography>
                        <Stack spacing={1.5}>
                            <Link href="/courses" color="inherit" underline="hover" sx={{ '&:hover': { color: '#3498db' } }}>
                                All Courses
                            </Link>
                            <Link href="/quiz" color="inherit" underline="hover" sx={{ '&:hover': { color: '#3498db' } }}>
                                Practice Quizzes
                            </Link>
                            <Link href="/profile" color="inherit" underline="hover" sx={{ '&:hover': { color: '#3498db' } }}>
                                My Progress
                            </Link>
                        </Stack>
                    </Grid>
                    
                    <Grid item xs={12} md={4}>
                        <Typography variant="subtitle1" gutterBottom fontWeight={600} sx={{ color: '#3498db', mb: 2 }}>
                            Get in Touch
                        </Typography>
                        <Stack spacing={2}>
                            <Stack direction="row" alignItems="center" spacing={1}>
                                <Email sx={{ fontSize: 18, color: '#3498db' }} />
                                <Typography variant="body2">support@educenter.com</Typography>
                            </Stack>
                            <Stack direction="row" alignItems="center" spacing={1}>
                                <Phone sx={{ fontSize: 18, color: '#3498db' }} />
                                <Typography variant="body2">+91 98765 43210</Typography>
                            </Stack>
                            <Stack direction="row" alignItems="flex-start" spacing={1}>
                                <LocationOn sx={{ fontSize: 18, color: '#3498db', mt: 0.2 }} />
                                <Typography variant="body2" sx={{ lineHeight: 1.5 }}>
                                    123 Education Street<br />
                                    Learning District, New Delhi<br />
                                    India - 110001
                                </Typography>
                            </Stack>
                        </Stack>
                    </Grid>
                </Grid>
                
                <Box sx={{ 
                    borderTop: '1px solid rgba(189, 195, 199, 0.2)', 
                    mt: { xs: 3, md: 4 }, 
                    pt: { xs: 2, md: 3 }, 
                    textAlign: 'center' 
                }}>
                    <Typography variant="body2" sx={{ color: '#bdc3c7' }}>
                        © {new Date().getFullYear()} EduCenter Academy. All rights reserved. Made with ❤️ for learners worldwide.
                    </Typography>
                </Box>
            </Container>
        </Box>
    );
};
