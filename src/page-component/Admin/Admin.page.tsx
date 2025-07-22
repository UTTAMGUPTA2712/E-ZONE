import { Box, Grid, Paper, Typography, Button } from '@mui/material';
import { useRouter } from 'next/navigation';
import { School, Quiz, Group, AssignmentInd, PersonAdd } from '@mui/icons-material';

const AdminDashboard = () => {
  const router = useRouter();
  const navItems = [
    {
      title: 'Courses',
      description: 'Manage all courses, add new ones, and edit details.',
      icon: <School fontSize="large" color="primary" />,
      href: '/admin/courses',
    },
    {
      title: 'Quizzes',
      description: 'Create, edit, and manage quizzes for your courses.',
      icon: <Quiz fontSize="large" color="primary" />,
      href: '/admin/quizzes',
    },
    {
      title: 'Enrollments',
      description: 'Approve or reject course enrollments.',
      icon: <Group fontSize="large" color="primary" />,
      href: '/admin/enrollments',
    },
    {
      title: 'Student Applications',
      description: 'Review and approve student applications.',
      icon: <AssignmentInd fontSize="large" color="primary" />,
      href: '/admin/applications',
    },
    {
      title: 'Register Student',
      description: 'Register a new student application manually.',
      icon: <PersonAdd fontSize="large" color="primary" />,
      href: '/admin/register-student',
    },
  ];

  return (
    <Box sx={{ p: 6 }}>
      <Typography variant="h3" align="center" fontWeight={700} gutterBottom>
        Admin Control Panel
      </Typography>
      <Typography variant="h6" align="center" color="text.secondary" sx={{ mb: 6 }}>
        Manage all aspects of your academy from one place.
      </Typography>
      <Grid container spacing={4} justifyContent="center">
        {navItems.map((item) => (
          <Grid item xs={12} sm={6} md={3} key={item.title}>
            <Paper elevation={4} sx={{ p: 4, textAlign: 'center', borderRadius: 3, height: '100%' }}>
              <Box sx={{ mb: 2 }}>{item.icon}</Box>
              <Typography variant="h6" fontWeight={600} gutterBottom>{item.title}</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>{item.description}</Typography>
              <Button variant="contained" color="primary" fullWidth onClick={() => router.push(item.href)}>
                Go to {item.title}
              </Button>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default AdminDashboard;
