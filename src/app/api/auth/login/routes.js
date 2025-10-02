import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { mongooseConnect } from '@/lib/mongoose';
import User from '@/models/User';
import { signToken } from '@/lib/auth';


export async function POST(req) {
    try {
        const { email, password } = await req.json();
        if (!email || !password) return NextResponse.json({ error: 'email and password required' }, { status: 400 });


        await mongooseConnect();
        const user = await User.findOne({ email });
        if (!user) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });


        const ok = await bcrypt.compare(password, user.password);
        if (!ok) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });


        const token = signToken({ id: user._id, email: user.email });
        const userObj = { id: user._id, name: user.name, email: user.email, userType: user.userType };
        return NextResponse.json({ user: userObj, token });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: err.message || 'Server error' }, { status: 500 });
    }
}