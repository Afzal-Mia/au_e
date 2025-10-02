import { NextResponse } from 'next/server';
import { mongooseConnect } from '@/lib/mongoose';
import Product from '@/models/Product';
import { getUserFromToken, requireAuth, requireUserType } from '@/lib/auth';


export async function GET(req) {
    try {
    
        await mongooseConnect();
        const products = await Product.find().populate('createdBy', 'name email userType').sort({ createdAt: -1 });
        return NextResponse.json({ products });
    } catch (err) {
        const status = err.status || 500;
        return NextResponse.json({ error: err.message || 'Server error' }, { status });
    }
}


export async function POST(req) {
    try {
        const auth = req.headers.get('authorization') || '';
        const user = await getUserFromToken(auth);
        requireAuth(user);
        requireUserType(user, ['seller', 'admin']);


        const { imageUrl, description } = await req.json();
        if (!imageUrl) return NextResponse.json({ error: 'imageUrl required' }, { status: 400 });


        await mongooseConnect();
        const product = await Product.create({ imageUrl, description, createdBy: user.id });
        return NextResponse.json({ product }, { status: 201 });
    } catch (err) {
        const status = err.status || 500;
        return NextResponse.json({ error: err.message || 'Server error' }, { status });
    }
}