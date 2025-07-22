"use client";
import { Box, Stack, Typography, Container, Grid, Card, CardContent, Button, useTheme, useMediaQuery } from '@mui/material';
import { Carousal } from 'src/components';
import { School, Quiz, EmojiEvents, Group } from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import './Home.styles.scss';

const HomePage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const router = useRouter();

  const carousalList = [
    (
      <Box className="student-image-container">
        <Box className="student-image" sx={{ backgroundImage: `url("/images/studentOne.png")` }} />
      </Box>
    ),
    (
      <Box className="student-image-container">
        <Box className="student-image" sx={{ backgroundImage: `url("/images/studentTwo.png")` }} />
      </Box>
    ),
    (
      <Box className="student-image-container">
        <Box className="student-image" sx={{ backgroundImage: `url("/images/studentThree.png")` }} />
      </Box>
    )
  ];

  return (
    <Box sx={{ pt: { xs: 7, md: 8 }, minHeight: '100vh', bgcolor: 'grey.50' }}>
      {/* Carousal at the Top */}
      <Box sx={{ width: "100%", height: { xs: '400px', md: '600px' }, mx: 'auto', mb: 6 }}>
        <Carousal
          carousalList={carousalList}
          autoPlay
          title='EduCenter Academy'
          description='Empowering minds through innovative education and technology.'
          hideDots
          hideNavigationButton
          customPanel
        />
      </Box>

      {/* Hero Section - Minimal, Bold, Modern */}
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography 
            variant={isMobile ? "h3" : "h2"} 
            sx={{ fontWeight: 800, letterSpacing: 1, mb: 2, color: 'primary.main' }}
          >
            EduCenter Academy
          </Typography>
          <Typography 
            variant={isMobile ? "h6" : "h5"} 
            sx={{ fontWeight: 500, mb: 3, color: 'text.secondary' }}
          >
            Transforming Education Through Innovation
          </Typography>
          <Typography 
            variant="body1" 
            sx={{ 
              maxWidth: 600, 
              mx: 'auto', 
              color: 'text.secondary', 
              fontSize: { xs: 16, md: 18 },
              lineHeight: 1.6
            }}
          >
            Join thousands of students in our comprehensive learning platform. Access expert-led courses, 
            interactive assessments, and personalized learning paths designed for your success.
          </Typography>
        </Box>

        {/* Features Grid */}
        <Grid container spacing={4} sx={{ mb: 8 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card 
              elevation={0}
              sx={{ 
                textAlign: 'center', 
                p: 3, 
                height: '100%',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                borderRadius: 3,
                transition: 'transform 0.3s ease',
                '&:hover': { transform: 'translateY(-8px)' }
              }}
            >
              <School sx={{ fontSize: 48, mb: 2, opacity: 0.9 }} />
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                Expert Courses
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Learn from industry professionals with real-world experience
              </Typography>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card 
              elevation={0}
              sx={{ 
                textAlign: 'center', 
                p: 3, 
                height: '100%',
                background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                color: 'white',
                borderRadius: 3,
                transition: 'transform 0.3s ease',
                '&:hover': { transform: 'translateY(-8px)' }
              }}
            >
              <Quiz sx={{ fontSize: 48, mb: 2, opacity: 0.9 }} />
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                Interactive Quizzes
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Test your knowledge with engaging assessments and instant feedback
              </Typography>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card 
              elevation={0}
              sx={{ 
                textAlign: 'center', 
                p: 3, 
                height: '100%',
                background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                color: 'white',
                borderRadius: 3,
                transition: 'transform 0.3s ease',
                '&:hover': { transform: 'translateY(-8px)' }
              }}
            >
              <EmojiEvents sx={{ fontSize: 48, mb: 2, opacity: 0.9 }} />
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                Achievements
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Earn certificates and track your learning progress
              </Typography>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card 
              elevation={0}
              sx={{ 
                textAlign: 'center', 
                p: 3, 
                height: '100%',
                background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                color: 'white',
                borderRadius: 3,
                transition: 'transform 0.3s ease',
                '&:hover': { transform: 'translateY(-8px)' }
              }}
            >
              <Group sx={{ fontSize: 48, mb: 2, opacity: 0.9 }} />
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                Community
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Connect with fellow learners and share knowledge
              </Typography>
            </Card>
          </Grid>
        </Grid>

        {/* Call to Action */}
        <Box sx={{ 
          textAlign: 'center', 
          py: { xs: 4, md: 6 }, 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
          color: 'white', 
          borderRadius: 4, 
          boxShadow: '0 8px 32px rgba(102, 126, 234, 0.3)',
          mb: 4
        }}>
          <Typography variant={isMobile ? "h5" : "h4"} sx={{ fontWeight: 700, mb: 2 }}>
            Ready to Start Your Learning Journey?
          </Typography>
          <Typography variant="body1" sx={{ mb: 3, opacity: 0.9, maxWidth: 500, mx: 'auto' }}>
            Join our community of learners and unlock your potential with our comprehensive courses and resources.
          </Typography>
          <Stack 
            direction={{ xs: 'column', sm: 'row' }} 
            spacing={2} 
            justifyContent="center"
            sx={{ maxWidth: 400, mx: 'auto' }}
          >
            <Button 
              variant="contained" 
              size="large"
              onClick={() => router.push('/courses')}
              sx={{ 
                backgroundColor: 'white', 
                color: '#667eea',
                fontWeight: 600,
                px: 4,
                '&:hover': { backgroundColor: '#f5f5f5', transform: 'translateY(-2px)' }
              }}
            >
              Explore Courses
            </Button>
            <Button 
              variant="outlined" 
              size="large"
              onClick={() => router.push('/register')}
              sx={{ 
                borderColor: 'white', 
                color: 'white',
                fontWeight: 600,
                px: 4,
                '&:hover': { 
                  backgroundColor: 'rgba(255,255,255,0.1)', 
                  borderColor: 'white',
                  transform: 'translateY(-2px)'
                }
              }}
            >
              Get Started
            </Button>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};

export default HomePage;
