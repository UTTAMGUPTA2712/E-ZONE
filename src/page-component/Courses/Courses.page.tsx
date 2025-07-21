import { Box, Button, Card, CardActions, CardContent, Chip, Grid, Stack, Typography } from '@mui/material';
import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Loader } from 'src/components';
import { useAppDispatch, useAppSelector, useNotification } from 'src/hooks';
import { GetCourse, AddEnrollment } from 'src/store';

import './Courses.styles.scss';

const CoursesPage = () => {
  const [loading, setLoading] = useState(false);
  const courses = useAppSelector((state) => state.courses.courses);
  const user = useAppSelector((state) => state.auth.user);
  const userEnrollments = useAppSelector((state) => state.enrollment.userEnrollments);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const showNotification = useNotification();
  const prevStatuses = useRef<{ [courseId: string]: string }>({});

  const getData = async () => {
    setLoading(true);
    await dispatch(GetCourse());
    setLoading(false);
  };

  const handleEnrollment = async (courseId: string) => {
    if (!user) {
      showNotification('Please login to enroll in courses', 'warning');
      router.push('/login');
      return;
    }

    try {
      setLoading(true);
      await dispatch(AddEnrollment({ userId: user.email, courseId }));
      showNotification('Enrollment request submitted! Pending admin approval.', 'info');
    } catch (error) {
      showNotification('Failed to enroll in course', 'error');
    } finally {
      setLoading(false);
    }
  };

  const isEnrolled = (courseId: string) => {
    return userEnrollments.some(enrollment => enrollment.courseId === courseId && enrollment.status === 'approved');
  };

  const getEnrollmentStatus = (courseId: string) => {
    const enrollment = userEnrollments.find(e => e.courseId === courseId);
    if (!enrollment) return 'not_enrolled';
    return enrollment.status;
  };

  useEffect(() => {
    if (courses.length === 0) {
      getData();
    }
  }, []);

  useEffect(() => {
    userEnrollments.forEach(enrollment => {
      const prev = prevStatuses.current[enrollment.courseId];
      if (prev && prev !== enrollment.status) {
        if (enrollment.status === 'approved') {
          showNotification('Your enrollment for ' + enrollment.courseId + ' has been approved!', 'success');
        } else if (enrollment.status === 'rejected') {
          showNotification('Your enrollment for ' + enrollment.courseId + ' has been rejected.', 'error');
        }
      }
      prevStatuses.current[enrollment.courseId] = enrollment.status;
    });
  }, [userEnrollments]);

  return (
    <>
      {loading && <Loader />}
      <Box sx={{ pt: 10, px: 4, pb: 4 }}>
        <Typography variant="h3" textAlign="center" gutterBottom sx={{ mb: 6 }}>
          Available Courses
        </Typography>

        <Grid container spacing={4}>
          {courses.map((course) => (
            <Grid item xs={12} sm={6} md={4} key={course.uuid}>
              <Card
                elevation={3}
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.2s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 6
                  }
                }}
              >
                <CardContent sx={{ flexGrow: 1 }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                    <Typography variant="h5" component="h2" gutterBottom>
                      {course.name}
                    </Typography>
                    {(() => {
                      const status = getEnrollmentStatus(course.uuid);
                      if (status === 'approved') return <Chip label="Enrolled" color="success" size="small" />;
                      if (status === 'pending') return <Chip label="Pending Approval" color="warning" size="small" />;
                      if (status === 'rejected') return <Chip label="Rejected" color="error" size="small" />;
                      return null;
                    })()}
                  </Stack>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {course.description}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Course ID: {course.uuid}
                  </Typography>
                </CardContent>
                <CardActions sx={{ p: 2, pt: 0 }}>
                  {getEnrollmentStatus(course.uuid) === 'approved' ? (
                    <Button
                      fullWidth
                      variant="outlined"
                      onClick={() => router.push(`/quiz?courseId=${course.uuid}`)}
                    >
                      Take Quiz
                    </Button>
                  ) : (
                    <Button
                      fullWidth
                      variant="contained"
                      onClick={() => handleEnrollment(course.uuid)}
                      disabled={getEnrollmentStatus(course.uuid) === 'pending'}
                    >
                      {getEnrollmentStatus(course.uuid) === 'pending' ? 'Pending Approval' : 'Enroll Now'}
                    </Button>
                  )}
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>

        {courses.length === 0 && !loading && (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" color="text.secondary">
              No courses available at the moment.
            </Typography>
          </Box>
        )}
      </Box>
    </>
  );
};

export default CoursesPage;