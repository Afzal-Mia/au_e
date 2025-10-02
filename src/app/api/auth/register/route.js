import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { mongooseConnect } from '@/lib/mongoose';
import User from '@/models/User';
import { signToken } from '@/lib/auth';


export async function POST(req) {
    try {
        const body = await req.json();
        const { name, email, password, userType } = body;
        if (!name || !email || !password) {
            return NextResponse.json({ error: 'name, email, password required' }, { status: 400 });
        }
        await mongooseConnect();


        const existing = await User.findOne({ email });
        if (existing) return NextResponse.json({ error: 'Email already in use' }, { status: 409 });


        const hashed = await bcrypt.hash(password, 10);
        const user = await User.create({ name, email, password: hashed, userType: userType || 'buyer' });
        const token = signToken({ id: user._id, email: user.email });


        const userObj = { id: user._id, name: user.name, email: user.email, userType: user.userType };
        return NextResponse.json({ user: userObj, token }, { status: 201 });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: err.message || 'Server error' }, { status: 500 });
    }
}

