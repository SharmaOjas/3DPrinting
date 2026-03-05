import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/db';
import Order from '@/models/Order';

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        const data = await req.json();
        await dbConnect();

        const order = await Order.create({
            ...data,
            buyerId: session.user.id,
            timeline: [{ status: 'pending', note: 'Order created' }],
        });

        return NextResponse.json(order, { status: 201 });
    } catch (error) {
        console.error('Create order error:', error);
        return NextResponse.json(
            { message: 'Error creating order' },
            { status: 500 }
        );
    }
}

export async function GET() {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        await dbConnect();

        let query = {};
        if (session.user.role === 'buyer') {
            query = { buyerId: session.user.id };
        }
        // Admin sees all

        const orders = await Order.find(query)
            .populate('buyerId', 'name email')
            .sort({ createdAt: -1 });

        return NextResponse.json(orders);
    } catch (error) {
        console.error('Fetch orders error:', error);
        return NextResponse.json(
            { message: 'Error fetching orders' },
            { status: 500 }
        );
    }
}
