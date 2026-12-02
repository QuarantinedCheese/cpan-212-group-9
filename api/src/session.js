import MongoStore from 'connect-mongo';
import session from 'express-session';

// Cookie name
export const SESSION_COOKIE_NAME = 'browse.sid';

const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;

// Get process vars.
const secret = process.env.SESSION_SECRET;
if (!secret) {
    console.error("SESSION_SECRET is not set. Copy it from .env.example into .env, and run the command to get a long random value.");
    process.exit(1);
}

const mongoUrl = process.env.MONGODB_URI;
if (!mongoUrl) {
    console.error("MONGODB_URI is not set. Copy .env.example to .env and put a connection string in it.");
    process.exit(1);
}


const store = MongoStore.create({ mongoUrl: mongoUrl, collectionName: 'sessions' });

const cookieSettings = {
    httpOnly: true, // Prevents script injection
    sameSite: 'lax', // The cookie does not get sent to other sites when a form is posted to ours.
    secure: process.env.NODE_ENV === 'production',
    maxAge: SEVEN_DAYS,
}

export const sessionMiddleware = session({
    name: SESSION_COOKIE_NAME,
    secret: secret,
    store: store,
    resave: false,
    saveUninitialized: false,
    cookie: cookieSettings,
})