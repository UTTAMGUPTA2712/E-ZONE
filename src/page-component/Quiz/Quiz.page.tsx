import { Box, Button, Card, CardContent, FormControl, FormControlLabel, Radio, RadioGroup, Stack, Typography, LinearProgress, Chip } from '@mui/material';
import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Loader } from 'src/components';
import { useAppDispatch, useAppSelector, useNotification } from 'src/hooks';
import { GetQuiz } from 'src/store';

import './Quiz.styles.scss';

const QuizPage = () => {
  const [loading, setLoading] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [score, setScore] = useState(0);

  const quizzes = useAppSelector((state) => state.quiz.quizzes);
  const user = useAppSelector((state) => state.auth.user);
  const userEnrollments = useAppSelector((state) => state.enrollment.userEnrollments);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();
  const showNotification = useNotification();

  const courseId = searchParams?.get('courseId');
  const availableQuiz = quizzes.find(quiz => quiz.courseId === courseId);
  const isApproved = userEnrollments.some(e => e.courseId === courseId && e.status === 'approved');

  // Mock questions for demonstration
  const mockQuestions = [
    {
      id: 1,
      text: "What is the capital of France?",
      options: ["London", "Berlin", "Paris", "Madrid"],
      correctAnswer: 2
    },
    {
      id: 2,
      text: "Which programming language is known for web development?",
      options: ["Python", "JavaScript", "C++", "Java"],
      correctAnswer: 1
    },
    {
      id: 3,
      text: "What does HTML stand for?",
      options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlink and Text Markup Language"],
      correctAnswer: 0
    }
  ];

  useEffect(() => {
    if (!user) {
      showNotification('Please login to take quizzes', 'warning');
      router.push('/login');
      return;
    }

    if (!courseId) {
      showNotification('No course selected', 'error');
      router.push('/courses');
      return;
    }

    if (quizzes.length === 0) {
      dispatch(GetQuiz());
    }
  }, [user, courseId, quizzes.length, dispatch, router, showNotification]);

  useEffect(() => {
    if (quizStarted && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && quizStarted) {
      handleSubmitQuiz();
    }
  }, [timeLeft, quizStarted]);

  const startQuiz = () => {
    setQuizStarted(true);
    setTimeLeft((availableQuiz?.timeLimit || 30) * 60); // Convert minutes to seconds
  };

  const handleAnswerChange = (questionIndex: number, answer: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionIndex]: answer
    }));
  };

  const handleNextQuestion = () => {
    if (currentQuestion < mockQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmitQuiz = () => {
    let correctAnswers = 0;
    mockQuestions.forEach((question, index) => {
      if (parseInt(answers[index]) === question.correctAnswer) {
        correctAnswers++;
      }
    });

    const finalScore = (correctAnswers / mockQuestions.length) * 100;
    setScore(finalScore);
    setQuizCompleted(true);
    setQuizStarted(false);

    showNotification(`Quiz completed! Your score: ${finalScore.toFixed(1)}%`, 'success');
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  if (loading) return <Loader />;

  if (!availableQuiz && quizzes.length > 0) {
    return (
      <Box sx={{ pt: 10, px: 4, textAlign: 'center' }}>
        <Typography variant="h5" color="error">
          No quiz available for this course yet.
        </Typography>
        <Button variant="contained" onClick={() => router.push('/courses')} sx={{ mt: 2 }}>
          Back to Courses
        </Button>
      </Box>
    );
  }

  if (!isApproved) {
    return (
      <Box sx={{ pt: 10, px: 4, textAlign: 'center' }}>
        <Typography variant="h5" color="error">
          Your enrollment for this course is not approved yet. Please wait for admin approval.
        </Typography>
        <Button variant="contained" onClick={() => router.push('/courses')} sx={{ mt: 2 }}>
          Back to Courses
        </Button>
      </Box>
    );
  }

  if (quizCompleted) {
    return (
      <Box sx={{ pt: 10, px: 4, textAlign: 'center' }}>
        <Card sx={{ maxWidth: 600, mx: 'auto', p: 4 }}>
          <Typography variant="h4" gutterBottom color="primary">
            Quiz Completed! 🎉
          </Typography>
          <Typography variant="h2" sx={{ my: 3, color: score >= 70 ? 'success.main' : 'error.main' }}>
            {score.toFixed(1)}%
          </Typography>
          <Typography variant="body1" sx={{ mb: 3 }}>
            You answered {mockQuestions.filter((_, index) => parseInt(answers[index]) === _.correctAnswer).length} out of {mockQuestions.length} questions correctly.
          </Typography>
          <Stack direction="row" spacing={2} justifyContent="center">
            <Button variant="contained" onClick={() => router.push('/courses')}>
              Back to Courses
            </Button>
            <Button variant="outlined" onClick={() => window.location.reload()}>
              Retake Quiz
            </Button>
          </Stack>
        </Card>
      </Box>
    );
  }

  if (!quizStarted) {
    return (
      <Box sx={{ pt: 10, px: 4 }}>
        <Card sx={{ maxWidth: 600, mx: 'auto', p: 4, textAlign: 'center' }}>
          <Typography variant="h4" gutterBottom>
            {availableQuiz?.title || 'Course Quiz'}
          </Typography>
          <Typography variant="body1" sx={{ mb: 3 }}>
            {availableQuiz?.description || 'Test your knowledge with this quiz.'}
          </Typography>
          <Stack spacing={2} sx={{ mb: 4 }}>
            <Typography variant="body2">
              <strong>Questions:</strong> {mockQuestions.length}
            </Typography>
            <Typography variant="body2">
              <strong>Time Limit:</strong> {availableQuiz?.timeLimit || 30} minutes
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Once you start, you cannot pause the quiz. Make sure you have enough time to complete it.
            </Typography>
          </Stack>
          <Button variant="contained" size="large" onClick={startQuiz}>
            Start Quiz
          </Button>
        </Card>
      </Box>
    );
  }

  const currentQ = mockQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / mockQuestions.length) * 100;

  return (
    <Box sx={{ pt: 10, px: 4, pb: 4 }}>
      <Card sx={{ maxWidth: 800, mx: 'auto' }}>
        <CardContent sx={{ p: 4 }}>
          {/* Header */}
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
            <Typography variant="h5">
              Question {currentQuestion + 1} of {mockQuestions.length}
            </Typography>
            <Chip
              label={formatTime(timeLeft)}
              color={timeLeft < 300 ? 'error' : 'primary'}
              variant="outlined"
            />
          </Stack>

          {/* Progress Bar */}
          <LinearProgress variant="determinate" value={progress} sx={{ mb: 4, height: 8, borderRadius: 4 }} />

          {/* Question */}
          <Typography variant="h6" sx={{ mb: 3 }}>
            {currentQ.text}
          </Typography>

          {/* Options */}
          <FormControl component="fieldset" fullWidth sx={{ mb: 4 }}>
            <RadioGroup
              value={answers[currentQuestion] || ''}
              onChange={(e) => handleAnswerChange(currentQuestion, e.target.value)}
            >
              {currentQ.options.map((option, index) => (
                <FormControlLabel
                  key={index}
                  value={index.toString()}
                  control={<Radio />}
                  label={option}
                  sx={{
                    mb: 1,
                    p: 1,
                    border: '1px solid transparent',
                    borderRadius: 1,
                    '&:hover': { bgcolor: 'grey.50' },
                    ...(answers[currentQuestion] === index.toString() && {
                      bgcolor: 'primary.50',
                      borderColor: 'primary.main'
                    })
                  }}
                />
              ))}
            </RadioGroup>
          </FormControl>

          {/* Navigation */}
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Button
              variant="outlined"
              onClick={handlePreviousQuestion}
              disabled={currentQuestion === 0}
            >
              Previous
            </Button>

            <Typography variant="body2" color="text.secondary">
              {Object.keys(answers).length} of {mockQuestions.length} answered
            </Typography>

            {currentQuestion === mockQuestions.length - 1 ? (
              <Button
                variant="contained"
                onClick={handleSubmitQuiz}
                color="success"
              >
                Submit Quiz
              </Button>
            ) : (
              <Button
                variant="contained"
                onClick={handleNextQuestion}
              >
                Next
              </Button>
            )}
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default QuizPage;