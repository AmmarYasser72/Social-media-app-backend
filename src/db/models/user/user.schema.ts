import { Schema } from "mongoose";
import { UserProvider, UserGender, UserRole, IUser } from "../../../shared";

export const userSchema = new Schema<IUser>(
    {
        firstName: {
            type: String,
            required: true,
        },
        lastName: {
            type: String,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        password: {
            type: String,
            required: function (): boolean {
                return this.provider === UserProvider.local;
            },
        },
        age: {
            type: Number,
        },
        bio: {
            type: String,
            trim: true,
            maxlength: 160,
        },
        gender: {
            type: Number,
            enum: UserGender,
            default: UserGender.male,
        },
        profilePicture: String,
        coverPicture: String,
        role: {
            type: Number,
            enum: UserRole,
            default: UserRole.user,
        },
        provider: {
            type: Number,
            enum: UserProvider,
            default: UserProvider.local,
        },
        confirmed: {
            type: Boolean,
            default: false,
        },
        otp: String,
        otpExpiration: Date,
        friends: [{
            type: Schema.Types.ObjectId,
            ref: 'User',
        }],
        blocked: [{
            type: Schema.Types.ObjectId,
            ref: 'User',
        }],
        isDeleted: {
            type: Boolean,
            default: false,
            index: true,
        },
        deletedAt: Date,
    },
    {
        timestamps: true,
        strict: true,
        id: false,
        toJSON: { virtuals: true },
        toObject: { virtuals: true },
    },
);

userSchema.virtual("username").set(function(value) {
    const [firstName, lastName] = value.split(' ');
    if (!lastName) {
        this.set({ firstName, lastName: '' });
    }
    this.set({ firstName, lastName });
}).get(function() {
    if (!this.lastName) {
        return this.firstName;
    }
    return `${this.firstName} ${this.lastName}`;
});
