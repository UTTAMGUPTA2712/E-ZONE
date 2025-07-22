import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { thunk } from 'redux-thunk';
import storage from 'redux-persist/lib/storage';
import { persistReducer } from 'redux-persist';

import authReducer from './auth/auth.slice';
import coursesReducer from './courses/course.slice';
import appReducer from './app/app.slice';
import registerReducer from './register/register.slice';
import applicationReducer from './application/application.slice';
import quizReducer from './quiz/quiz.slice';
import enrollmentReducer from './enrollment/enrollment.slice';

const configDetail = {
  key: 'root',
  version: 1,
  storage
};

const rootReducer = combineReducers({
  auth: authReducer,
  courses: coursesReducer,
  app: appReducer,
  register: registerReducer,
  application: applicationReducer,
  quiz: quizReducer,
  enrollment: enrollmentReducer,
});

const persistReduce = persistReducer(configDetail, rootReducer);

export const store = configureStore({
  reducer: persistReduce,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware()
});

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
