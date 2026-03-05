import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/db';
import Order from '@/models/Order';

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

        const { id } = await params;
        await dbConnect();
        const order = await Order.findById(id)
            .populate('buyerId', 'name email')
            .populate('sellerId', 'name email sellerProfile');

        if (!order) return NextResponse.json({ message: 'Order not found' }, { status: 404 });

        // Access control
        if (
            session.user.role !== 'admin' &&
            order.buyerId._id.toString() !== session.user.id &&
            order.sellerId._id.toString() !== session.user.id
        ) {
            return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
        }

        return NextResponse.json(order);
    } catch {
        return NextResponse.json({ message: 'Error fetching order' }, { status: 500 });
    }
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

        const { status } = await req.json();
        const { id } = await params;
        await dbConnect();

        const order = await Order.findById(id);
        if (!order) return NextResponse.json({ message: 'Order not found' }, { status: 404 });

        // Only seller or admin can update status
        if (session.user.role !== 'admin' && order.sellerId.toString() !== session.user.id) {
            return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
        }

        order.status = status;
        order.timeline.push({
            status,
            timestamp: new Date(),
            note: `Status updated to ${status} by ${session.user.name}`,
        });

        await order.save();

        return NextResponse.json(order);
    } catch {
        return NextResponse.json({ message: 'Error updating order' }, { status: 500 });
    }
}
