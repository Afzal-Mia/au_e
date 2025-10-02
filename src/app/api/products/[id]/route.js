import { NextResponse } from 'next/server';
import { mongooseConnect } from '@/lib/mongoose';
import Product from '@/models/Product';
import { getUserFromToken, requireAuth, requireUserType } from '@/lib/auth';


export async function DELETE(req, { params }) {
try {
const auth = req.headers.get('authorization') || '';
const user = await getUserFromToken(auth);
requireAuth(user);
requireUserType(user, ['admin']);


const { id } = params;
await mongooseConnect();
const deleted = await Product.findByIdAndDelete(id);
if (!deleted) return NextResponse.json({ error: 'Product not found' }, { status: 404 });
return NextResponse.json({ success: true });
} catch (err) {
const status = err.status || 500;
return NextResponse.json({ error: err.message || 'Server error' }, { status });
}
}

