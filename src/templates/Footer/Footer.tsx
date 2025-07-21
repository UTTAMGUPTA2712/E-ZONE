import { Instagram, LinkedIn, Google } from '@mui/icons-material';
import { Box, Container, Grid, IconButton, Link, Stack, Typography } from '@mui/material';

export const Footer = () => {
    return (
        <Box sx={{ background: '#181818', color: '#f0f0f0', py: 6, mt: 8 }} component="footer">
            <Container maxWidth="lg">
                <Grid container spacing={4}>
                    <Grid item xs={12} md={3}>
                        <Typography variant="h6" gutterBottom>E-Zone</Typography>
                        <Typography variant="body2" sx={{ color: '#b0b0b0' }}>
                            Empowering Digital Learning. Join us to access quality courses and resources for your growth.
                        </Typography>
                    </Grid>
                    <Grid item xs={6} md={2}>
                        <Typography variant="subtitle1" gutterBottom>About</Typography>
                        <Stack spacing={1}>
                            <Link href="/about" color="inherit" underline="hover">Our Story</Link>
                            <Link href="/about" color="inherit" underline="hover">Team</Link>
                            <Link href="/about" color="inherit" underline="hover">Careers</Link>
                        </Stack>
                    </Grid>
                    <Grid item xs={6} md={2}>
                        <Typography variant="subtitle1" gutterBottom>Services</Typography>
                        <Stack spacing={1}>
                            <Link href="/courses" color="inherit" underline="hover">Courses</Link>
                            <Link href="/quiz" color="inherit" underline="hover">Quizzes</Link>
                            <Link href="/register" color="inherit" underline="hover">Student Registration</Link>
                        </Stack>
                    </Grid>
                    <Grid item xs={6} md={2}>
                        <Typography variant="subtitle1" gutterBottom>Resources</Typography>
                        <Stack spacing={1}>
                            <Link href="/" color="inherit" underline="hover">Blog</Link>
                            <Link href="/" color="inherit" underline="hover">Help Center</Link>
                            <Link href="/" color="inherit" underline="hover">FAQs</Link>
                        </Stack>
                    </Grid>
                    <Grid item xs={6} md={3}>
                        <Typography variant="subtitle1" gutterBottom>Contact</Typography>
                        <Typography variant="body2">Email: support@ezone.com</Typography>
                        <Typography variant="body2">Phone: +91 12345 67890</Typography>
                        <Stack direction="row" spacing={1} mt={2}>
                            <IconButton color="inherit" onClick={() => window.open('https://www.instagram.com/', '_blank')}>
                                <Instagram />
                            </IconButton>
                            <IconButton color="inherit" onClick={() => window.open('https://www.linkedin.com/', '_blank')}>
                                <LinkedIn />
                            </IconButton>
                            <IconButton color="inherit" onClick={() => window.open('https://www.google.com/', '_blank')}>
                                <Google />
                            </IconButton>
                        </Stack>
                    </Grid>
                </Grid>
                <Box sx={{ borderTop: '1px solid #333', mt: 4, pt: 3, textAlign: 'center' }}>
                    <Typography variant="body2" color="#b0b0b0">
                        © {new Date().getFullYear()} E-Zone. All rights reserved.
                    </Typography>
                </Box>
            </Container>
        </Box>
    );
};
