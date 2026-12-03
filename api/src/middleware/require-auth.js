import { User } from '../models/User.js';
import { HttpError } from '../utils/http-error.js';

// Add this to routes that need a logged-in user.
export async function requireAuth(req, res, next) {
    const userId = req.session.userId;
    if (!userId) {
        throw new HttpError(401, 'Log in to do this');
    }

    // Find user
    const user = await User.findById(userId);
    if (!user) {
        throw new HttpError(401, 'Log in to do this');
    }
    // Send user
    req.user = user;
    next();
}

export function checkUser(favourite, user) {
    if (!favourite.userId || !favourite.userId.equals(user._id)) {
        throw new HttpError(403, 'Only the user who favourited this piece can do this.');
    }
}