import bcrypt from 'bcryptjs';

import { HttpError } from '../utils/http-error.js';
import { User } from "../models/User.js";
import { getFallback } from '../utils/fallbackUser.js';
import { endUserSession, startUserSession } from '../utils/session.js';
import { SESSION_COOKIE_NAME } from '../session.js';

// How slow bcrypt is, each step doubles time. 12 takes a quarter.
// Makes guessing millions of passwords take years.
const BCRYPT_COST = 12;
// MongoDB's error code when a save breaks a unique index.
const DUPLICATE_KEY = 11000;


function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// req is the user request, res is the response we are building with each function
export async function listUsers(req, res) {
    const {username, q} = req.query
    // Shouldn't have to verify that username exists, but for artworks/favourites,
    // may be worth replacing 'username' with something like 'genre'.
    // May need to create a list of possible genres in the appropriate validators.

    // Search Validation
    if (q !== undefined && typeof q !== 'string') {
        throw new HttpError(400, 'invalid query', {q: 'Send q only once'});
    }

    // Filter declares what is wanted, empty {} means all of them.
    const filter = {};

    if (username) {
        filter.username = username;
    }
    if (q) {
        // i flag ignores upper and lowercase.
        filter.username = new RegExp(escapeRegex(q), 'i');
    }

    const users = await User.find(filter);
    res.json({ data: users });
}

export async function getUser(req, res) {
    // Finds user by ID and throws an error if it fails to find user.
    const user = await User.findById(req.params.id);
    if (!user) {
        throw new HttpError(404, 'User not found.');
    }
    res.json({data: user});
}

// REGISTER FUNCTION
export async function register(req, res) {
    // Creates new user based on request
    if (!req.body) {
        throw new HttpError(400, 'Validation failed', {body: 'Send a JSON object'});
    }

    const password = req.body.password;
    if (typeof password !== 'string' || password.length < 8) {
        throw new HttpError(400, 'Validation failed', { password: 'Password must be at least 8 chars.'});
    }

    if (bcrypt.truncates(password)) {
        throw new HttpError(400, 'Validation failed', {password: 'Password must be 72 bytes or fewer.'});
    }

    // Get hash
    const passwordHash = await bcrypt.hash(password, BCRYPT_COST)
    
    const user = new User({
        username: req.body.name,
        email: req.body.email,
        passwordHash: passwordHash,
    });

    // Check schema rules
    try {
        await user.save();
    } catch (error) {
        if (error.code === DUPLICATE_KEY) {
            throw new HttpError(409, 'An account already exists with this email.', {email: 'Already registered'});
        }
        throw error;
    }

    // Registering logs you in too.
    await startUserSession(req, user);
    res.status(201).json({ data: user });
}

// ME FUNCTION, RETURNS THE USER
export function me(req, res) {
    res.json({ data: req.user });
}

// LOGIN FUNCTION, ALLOWS THE USER TO LOGIN
export async function login(req, res) {
    if (!req.body) {
        throw new HttpError(400, 'Validation failed', { body: 'Send a JSON object'});
    }
    const INCORRECT_PASS_EMAIL = 'Email or password is incorrect'

    const email = req.body.email;
    const password = req.body.password;
    if (typeof email !== 'string' || typeof password !== 'string') {
        throw new HttpError(401, INCORRECT_PASS_EMAIL);
    }

    // Emails lowercase
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
        throw new HttpError(401, INCORRECT_PASS_EMAIL);
    }

    const matches = await bcrypt.compare(password, user.passwordHash);
    if (!matches) {
        throw new HttpError(401, INCORRECT_PASS_EMAIL);
    }

    await startUserSession(req, user);
    res.json({ data: user });
}

// LOGOUT FUNCTION, ALLOWS THE USER TO LOGOUT
export async function logout(req, res) {
    await endUserSession(req);
    res.clearCookie(SESSION_COOKIE_NAME); // Tell the browser to delete the cookie too.
    res.status(204).end();
}

export async function updateUser(req, res) {
    // Updates user profile based on the request
    const user = await User.findByIdAndUpdate(req.params.id, req.body,
        {
            new: true,
            runValidators: true,
        }
    );
    if (!user) {
        throw new HttpError(404, 'User not found.');
    }
    res.json({data: user});
}

export async function deleteUser(req, res) {
    const deleted = await User.findByIdAndDelete(req.params.id);
    // Deletes the user profile
    if (!deleted) {
        throw new HttpError(404, 'User not found.');
    }
    res.status(204).end();
}






// DEV TESTING
// Gets a single user from the seed data.
export async function getSingleUser(req, res) {
    const user = await getFallback();

    if (!user) {
        throw new HttpError(404, 'testusername1 not found, run the user seed first.');
    }

    res.json({data: user});
};