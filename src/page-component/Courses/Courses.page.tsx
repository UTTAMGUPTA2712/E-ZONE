import { Box, Button, Card, CardActions, CardContent, Chip, Grid, Stack, Typography, Container, useTheme, useMediaQuery } from '@mui/material';
import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Loader } from 'src/components';
import { useAppDispatch, useAppSelector, useNotification } from 'src/hooks';
import { GetCourse, AddEnrollment } from 'src/store';
import { School, Quiz, EmojiEvents } from '@mui/icons-material';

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
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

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
      <Box sx={{ pt: { xs: 10, md: 12 }, pb: 4, minHeight: '100vh', bgcolor: 'grey.50' }}>
        <Container maxWidth="lg">
          {/* Header Section */}
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography 
              variant={isMobile ? "h3" : "h2"} 
              gutterBottom 
              sx={{ 
                fontWeight: 700,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 2
              }}
            >
              Explore Our Courses
            </Typography>
            <Typography 
              variant="h6" 
              color="text.secondary" 
              sx={{ maxWidth: 600, mx: 'auto', mb: 4 }}
            >
              Discover comprehensive learning paths designed by industry experts
            </Typography>
          </Box>

          {courses.length === 0 && !loading ? (
            <Box sx={{ textAlign: 'center', py: 8 }}>
              <School sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
              <Typography variant="h5" color="text.secondary" gutterBottom>
                No courses available yet
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Check back soon for exciting new learning opportunities!
              </Typography>
            </Box>
          ) : (
            <Grid container spacing={4}>
              {courses.map((course) => {
                const status = getEnrollmentStatus(course.uuid);
                const isEnrolled = status === 'approved';
                const isPending = status === 'pending';
                const isRejected = status === 'rejected';

                return (
                  <Grid item xs={12} sm={6} lg={4} key={course.uuid}>
                    <Card
                      elevation={0}
                      sx={{
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        borderRadius: 3,
                        border: '1px solid',
                        borderColor: 'divider',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          transform: 'translateY(-8px)',
                          boxShadow: '0 12px 40px rgba(0,0,0,0.1)',
                          borderColor: 'primary.main'
                        }
                      }}
                    >
                      {/* Course Header */}
                      <Box sx={{ 
                        p: 3, 
                        background: isEnrolled 
                          ? 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
                          : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        color: 'white',
                        borderRadius: '12px 12px 0 0'
                      }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                          <School sx={{ fontSize: 32, opacity: 0.9 }} />
                          {(() => {
                            if (isEnrolled) return <Chip label="Enrolled" size="small" sx={{ backgroundColor: 'rgba(255,255,255,0.2)', color: 'white' }} />;
                            if (isPending) return <Chip label="Pending" size="small" sx={{ backgroundColor: 'rgba(255,193,7,0.2)', color: 'white' }} />;
                            if (isRejected) return <Chip label="Rejected" size="small" sx={{ backgroundColor: 'rgba(244,67,54,0.2)', color: 'white' }} />;
                            return null;
                          })()}
                        </Stack>
                        <Typography variant="h5" component="h2" sx={{ fontWeight: 600, mb: 1 }}>
                          {course.name}
                        </Typography>
                        <Typography variant="body2" sx={{ opacity: 0.9 }}>
                          Course ID: {course.uuid}
                        </Typography>
                      </Box>

                      {/* Course Content */}
                      <CardContent sx={{ flexGrow: 1, p: 3 }}>
                        <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                          {course.description}
                        </Typography>
                      </CardContent>

                      {/* Course Actions */}
                      <CardActions sx={{ p: 3, pt: 0 }}>
                        {isEnrolled ? (
                          <Button
                            fullWidth
                            variant="contained"
                            startIcon={<Quiz />}
                            onClick={() => router.push(`/quiz?courseId=${course.uuid}`)}
                            sx={{ 
                              py: 1.5,
                              background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                              '&:hover': {
                                background: 'linear-gradient(135deg, #3d8bfe 0%, #0091ea 100%)',
                              }
                            }}
                          >
                            Take Quiz
                          </Button>
                        ) : (
                          <Button
                            fullWidth
                            variant={isPending ? "outlined" : "contained"}
                            startIcon={<EmojiEvents />}
                            onClick={() => handleEnrollment(course.uuid)}
                            disabled={isPending}
                            sx={{ 
                              py: 1.5,
                              ...(isPending ? {
                                borderColor: 'warning.main',
                                color: 'warning.main'
                              } : {
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                '&:hover': {
                                  background: 'linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%)',
                                }
                              })
                            }}
                          >
                            {isPending ? 'Enrollment Pending' : 'Enroll Now'}
                          </Button>
                        )}
                      </CardActions>
                    </Card>
                  </Grid>
                );
              })}
            </Grid>
          )}
        </Container>
      </Box>
    </>
  );
};

export default CoursesPage;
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