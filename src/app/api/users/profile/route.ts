import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/db';
import User from '@/models/User';

export async function GET() {
    try {
        const session = await getServerSession(authOptions);
        if (!session) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

        await dbConnect();
        const user = await User.findById(session.user.id);
        return NextResponse.json(user);
    } catch {
        return NextResponse.json({ message: 'Error fetching profile' }, { status: 500 });
    }
}

export async function PUT(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

        const data = await req.json();
        await dbConnect();

        const user = await User.findByIdAndUpdate(
            session.user.id,
            { $set: data },
            { new: true }
        );

        return NextResponse.json(user);
    } catch {
        return NextResponse.json({ message: 'Error updating profile' }, { status: 500 });
    }
}
