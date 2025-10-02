import jwt from 'jsonwebtoken';
import { mongooseConnect } from '@/lib/mongoose';
import User from '@/models/User';


const JWT_SECRET = process.env.JWT_SECRET || 'secret_dev_change_me';
const JWT_EXPIRES_IN = '7d';


export function signToken(payload) {
return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}


export async function getUserFromToken(token) {
if (!token) return null;
try {
const decoded = jwt.verify(token.replace(/^Bearer\s*/i, ''), JWT_SECRET);
await mongooseConnect();
const user = await User.findById(decoded.id).select('-password');
return user || null;
} catch (err) {
return null;
}
}


export function requireAuth(user) {
if (!user) {
const err = new Error('Not authenticated');
err.status = 401;
throw err;
}
}


export function requireUserType(user, allowed = []) {
if (!allowed.includes(user.userType)) {
const err = new Error('Forbidden');
err.status = 403;
throw err;
}
}