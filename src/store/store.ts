import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { thunk } from 'redux-thunk';
import storage from 'redux-persist/lib/storage';
import { persistReducer } from 'redux-persist';

import authReducer from './auth/auth.slice';
import coursesReducer from './courses/course.slice';
import appReducer from './app/app.slice';
import registerReducer from './register/register.slice';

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
});

const persistReduce = persistReducer(configDetail, rootReducer);

export const store = configureStore({
  reducer: persistReduce,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(thunk)
});

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
