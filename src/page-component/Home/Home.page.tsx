import { Box, Button, Stack, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Carousal, TypeWriterEffectComponent } from 'src/components';
import { useAppDispatch, useAppSelector } from 'src/hooks';
import { GetCourse } from 'src/store';
import { downloadPdf } from 'src/libs/helper';
import { ServiceCard } from 'src/templates';

import './Home.styles.scss';

const HomePage = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const courses = useAppSelector((state) => state.courses.courses);
  const user = useAppSelector((state) => state.auth.user);

  useEffect(() => {
    if (courses.length === 0) {
      dispatch(GetCourse());
    }
  }, [dispatch, courses.length]);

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
    <Box sx={{ pt: 8 }}>
      {/* Hero Section */}
      <Box sx={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        py: 8,
        textAlign: 'center'
      }}>
        <Typography variant="h2" gutterBottom sx={{ fontWeight: 'bold' }}>
          Welcome to E-Zone Education Center
        </Typography>
        <Typography variant="h5" gutterBottom sx={{ mb: 4, opacity: 0.9 }}>
          Enhance your skills with our comprehensive courses and interactive quizzes
        </Typography>
        <Stack direction="row" spacing={2} justifyContent="center">
          {!user ? (
            <>
              <Button 
                variant="contained" 
                size="large" 
                sx={{ bgcolor: 'white', color: 'primary.main', '&:hover': { bgcolor: 'grey.100' } }}
                onClick={() => router.push('/register')}
              >
                Get Started
              </Button>
              <Button 
                variant="outlined" 
                size="large" 
                sx={{ borderColor: 'white', color: 'white', '&:hover': { borderColor: 'grey.300' } }}
                onClick={() => router.push('/login')}
              >
                Sign In
              </Button>
            </>
          ) : (
            <Button 
              variant="contained" 
              size="large" 
              sx={{ bgcolor: 'white', color: 'primary.main', '&:hover': { bgcolor: 'grey.100' } }}
              onClick={() => router.push('/courses')}
            >
              Browse Courses
            </Button>
          )}
        </Stack>
      </Box>

      {/* Features Section */}
      <Box sx={{ py: 8, px: 4 }}>
        <Typography variant="h3" textAlign="center" gutterBottom sx={{ mb: 6 }}>
          Why Choose E-Zone?
        </Typography>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={4} justifyContent="center">
          <Box sx={{ textAlign: 'center', maxWidth: 300 }}>
            <Typography variant="h5" gutterBottom color="primary">
              📚 Quality Courses
            </Typography>
            <Typography variant="body1">
              Learn from expertly crafted courses designed to enhance your skills and knowledge.
            </Typography>
          </Box>
          <Box sx={{ textAlign: 'center', maxWidth: 300 }}>
            <Typography variant="h5" gutterBottom color="primary">
              🎯 Interactive Quizzes
            </Typography>
            <Typography variant="body1">
              Test your knowledge with MCQ-based quizzes and get instant feedback on your performance.
            </Typography>
          </Box>
          <Box sx={{ textAlign: 'center', maxWidth: 300 }}>
            <Typography variant="h5" gutterBottom color="primary">
              📊 Track Progress
            </Typography>
            <Typography variant="body1">
              Monitor your learning journey with detailed performance analytics and progress tracking.
            </Typography>
          </Box>
        </Stack>
      </Stack>

      {/* Courses Section */}
      <Box sx={{ py: 8, px: 4, bgcolor: 'grey.50' }}>
        <Typography variant="h3" textAlign="center" gutterBottom sx={{ mb: 6 }}>
          Available Courses
        </Typography>
        <Stack justifyContent="center" width="100%" flexWrap="wrap" direction="row" gap={3}>
          {
            courses.slice(0, 6).map((course) => (
              <ServiceCard 
                key={course.uuid}
                id={course.uuid}
                name={course.name}
                description={course.description}
                backgroundColor="#f8f9fa"
                hoverColor="#e9ecef"
                navigationPath="courses"
              />
            ))
          }
        </Stack>
        {courses.length > 6 && (
          <Box sx={{ textAlign: 'center', mt: 4 }}>
            <Button 
              variant="contained" 
              size="large"
              onClick={() => router.push('/courses')}
            >
              View All Courses
            </Button>
          </Box>
        )}
      </Box>

      {/* Student Showcase */}
      <Box sx={{ height: '60vh', position: 'relative' }}>
        <Carousal
          carousalList={carousalList}
          autoPlay
          hideDots
          hideNavigationButton
          customPanel
        />
      </Box>

      {/* Call to Action */}
      <Box sx={{ 
        py: 8, 
        px: 4, 
        textAlign: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white'
      }}>
        <Typography variant="h3" gutterBottom>
          Ready to Start Learning?
        </Typography>
        <Typography variant="h6" gutterBottom sx={{ mb: 4, opacity: 0.9 }}>
          Join thousands of students who have enhanced their skills with E-Zone
        </Typography>
        {!user ? (
          <Button 
            variant="contained" 
            size="large" 
            sx={{ bgcolor: 'white', color: 'primary.main', '&:hover': { bgcolor: 'grey.100' } }}
            onClick={() => router.push('/register')}
          >
            Start Your Journey Today
          </Button>
        ) : null}
      </Box>
    </Box>
  );
};

export default HomePage;
