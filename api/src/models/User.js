import mongoose from 'mongoose';

// Scheme is the list of rules for each field
// Mongoose checks these before saving. Replaces the validators
const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: [true, 'Username is required'],
            trim: true,
            lowercase: true,
            minlength: [5, 'Username must be 5 to 30 chars.'],
            maxlength: [30, 'Username must be 5 to 30 chars.'],
            
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            trim: true,
            lowercase: true,
            maxlength: [254, 'Email must be 254 characters or fewer.'],
            match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Email must look like name@example.com'],
        },
        passwordHash: {
            type: String,
            required: true,
        }
    },
    {
        timestamps: {createdAt: true, updatedAt: false},
        toJSON: {
            // res.json() calls this for every user. MongoDB calls the id "_id", web expects "id"
            transform: function (doc, ret) {
                ret.id = ret._id.toString();
                delete ret._id;
                delete ret.__v;
                delete ret.passwordHash;
                return ret;
            },
        },
    },
);

export const User = mongoose.model('User', userSchema);