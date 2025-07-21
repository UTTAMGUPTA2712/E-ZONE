import { Box, Stack, Typography } from '@mui/material';
import { Carousal } from 'src/components';
import './Home.styles.scss';

const HomePage = () => {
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
    <Box sx={{ pt: 6, minHeight: '100vh', bgcolor: 'grey.50' }}>
      {/* Carousal at the Top */}
      <Box sx={{ width: "100%", height: '600px', mx: 'auto', mb: 6 }}>
        <Carousal
          carousalList={carousalList}
          autoPlay
          title='E-Zone Academy'
          description='Quality online courses, interactive quizzes, and a vibrant community—all in one place.'
          hideDots
          hideNavigationButton
          customPanel
        />
      </Box>

      {/* Hero Section - Minimal, Bold, Modern */}
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Typography variant="h2" sx={{ fontWeight: 800, letterSpacing: 1, mb: 2, color: 'primary.main' }}>
          E-Zone Academy
        </Typography>
        <Typography variant="h5" sx={{ fontWeight: 500, mb: 2, color: 'text.secondary' }}>
          Learn. Grow. Succeed.
        </Typography>
        <Typography variant="body1" sx={{ maxWidth: 500, mx: 'auto', color: 'text.secondary', fontSize: 18 }}>
          Quality online courses, interactive quizzes, and a vibrant community—all in one place.
        </Typography>
      </Box>

      {/* Features - Iconic, Simple, Visual */}
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={4} justifyContent="center" alignItems="center" sx={{ mb: 8 }}>
        <Box sx={{ textAlign: 'center', maxWidth: 220, p: 2, bgcolor: 'white', borderRadius: 3, boxShadow: 2 }}>
          <Typography variant="h3" color="primary" gutterBottom>📚</Typography>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>Expert Courses</Typography>
        </Box>
        <Box sx={{ textAlign: 'center', maxWidth: 220, p: 2, bgcolor: 'white', borderRadius: 3, boxShadow: 2 }}>
          <Typography variant="h3" color="primary" gutterBottom>🎯</Typography>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>Interactive Quizzes</Typography>
        </Box>
        <Box sx={{ textAlign: 'center', maxWidth: 220, p: 2, bgcolor: 'white', borderRadius: 3, boxShadow: 2 }}>
          <Typography variant="h3" color="primary" gutterBottom>🌟</Typography>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>Track Progress</Typography>
        </Box>
      </Stack>

      {/* Minimal Call to Action / Contact */}
      <Box sx={{ textAlign: 'center', py: 6, bgcolor: 'primary.main', color: 'white', borderRadius: 4, maxWidth: 700, mx: 'auto', boxShadow: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
          Ready to start your journey?
        </Typography>
        <Typography variant="body1" sx={{ mb: 2, fontSize: 18 }}>
          Email us: <a href="mailto:info@ezoneacademy.com" style={{ color: 'white', textDecoration: 'underline' }}>info@ezoneacademy.com</a>
        </Typography>
        <Typography variant="body2">
          Discover more <a href="/about" style={{ color: 'white', textDecoration: 'underline' }}>about us</a>.
        </Typography>
      </Box>
    </Box>
  );
};

export default HomePage;
