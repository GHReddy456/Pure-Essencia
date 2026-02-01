import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Franchise from '@/lib/models/Franchise';

// Prevent static prerendering for this API route
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    await dbConnect();
    const body = await req.json();
    
    const { name, email, location, category } = body;
    
    if (!name || !email || !location || !category) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const application = await Franchise.create({
      name,
      email,
      location,
      category,
    });

    return NextResponse.json({ success: true, data: application }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Something went wrong' },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  try {
    const adminSecret = process.env.ADMIN_SECRET;
    const providedSecret = req.headers.get('x-admin-secret');

    if (!adminSecret || providedSecret !== adminSecret) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();
    const applications = await Franchise.find({}).sort({ createdAt: -1 });

    return NextResponse.json({ success: true, data: applications });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Something went wrong' },
      { status: 500 }
    );
  }
}
