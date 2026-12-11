// Starts the app
import { app } from './app.js';
import { connectDb } from './db.js';
import mongoose from 'mongoose';

const port = process.env.PORT ?? 4000;

// Connect mongo first
await connectDb();

const server = app.listen(port, (error) => {
  if (error) {
    throw error;
  }
  console.log(`API running at http://localhost:${port}`);
});

// Render sends SIGTERM before instance stops, like when a new deploy is replacing it.
// Ctrl+C sends SIGNINT.
// Let requests finish and close connections before exiting.
function shutDown(signal) {
  console.log(`${signal} recieved, shutting down server`);

  // If a slow request keeps connections open, exit anyway.
  // unref() stops timer from keeping Node running.
  setTimeout(() => {
    console.error('Open connections did not close in time, exiting anyway');
    process.exit(1);
  }, SHUTDOWN_TIMEOUT_MS).unref();

  server.close(async () => {
    let exitCode = error ? 1 : 0;
    try {
      await mongoose.connection.close();
      console.log("Connections closed");
    } catch (closeError) {
      console.error("Could not close connections:", closeError);
      exitCode = 1;
    }
    process.exit(exitCode)
  })
}


process.once('SIGTERM', () => shutDown('SIGTERM'));
process.once('SIGINT', () => shutDown('SIGINT'));