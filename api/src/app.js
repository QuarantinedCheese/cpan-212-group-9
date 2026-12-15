// Creates the app and registers everything

import path from 'node:path';
import express from 'express';
import helmet from 'helmet';
import { requestLogger } from './middleware/request-logger.js';
import { notFound } from './middleware/not-found.js';
import { errorHandler } from './middleware/error-handler.js';
import mongoose from 'mongoose';

// Router imports
import { favouritesRouter } from './routes/favourites.routes.js';
import { artworkRouter } from './routes/artworks.routes.js';
import { usersRouter } from './routes/users.routes.js';
import { testRouter } from './routes/test.routes.js';

import { sessionMiddleware } from './session.js';
import { authRouter } from './routes/auth.routes.js';




export const app = express();

app.set('trust proxy', 1);
app.use(helmet());

// Express runs routes top to bottom, order matters
app.use(requestLogger);
app.use(express.json());
app.use(express.static(path.join(import.meta.dirname, '..', 'public')));

app.use(sessionMiddleware)

// CORS fix
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "http://localhost:3000");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.header("Access-Control-Allow-Credentials", "true");

  if (req.method ==="OPTIONS") {
    return res.sendStatus(204);
  }
  next();
});

app.get('/api/health', (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    res.status.json({ status: 'error', database: 'disconnected' });
  } else {
    res.json({ status: 'ok', database: 'connected'});
  }
});
// This is how Express knows what to do with each path
app.use('/api/users', usersRouter);
app.use('/api/favourites', favouritesRouter);
app.use('/api/artwork', artworkRouter);
app.use('/api/test', testRouter);

app.use('/api/auth', authRouter);

// Must stay last
app.use(notFound); // Catches anything no route matches
app.use(errorHandler); // Catches errors
