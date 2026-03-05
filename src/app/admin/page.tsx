'use client';

import { useEffect, useState } from 'react';
import { Users, ShoppingBag, DollarSign } from 'lucide-react';

interface Stats {
    totalUsers: number;
    totalOrders: number;
    totalRevenue: number;
}

interface UserData {
    _id: string;
    name: string;
    email: string;
    role: string;
    createdAt: string;
}

interface OrderData {
    _id: string;
    status: string;
    financials: { totalPrice: number };
    createdAt: string;
}

export default function AdminDashboard() {
    const [stats, setStats] = useState<Stats>({ totalUsers: 0, totalOrders: 0, totalRevenue: 0 });
    const [users, setUsers] = useState<UserData[]>([]);
    const [orders, setOrders] = useState<OrderData[]>([]);
    const [activeTab, setActiveTab] = useState('overview');

    useEffect(() => {
        // Fetch all data
        Promise.all([
            fetch('/api/users/all').then(res => res.json()),
            fetch('/api/orders').then(res => res.json())
        ]).then(([usersData, ordersData]) => {
            setUsers(usersData);
            setOrders(ordersData);

            setStats({
                totalUsers: usersData.length,
                totalOrders: ordersData.length,
                totalRevenue: ordersData.reduce((acc: number, o: OrderData) => acc + (o.financials.totalPrice || 0), 0),
            });
        });
    }, []);

    return (
        <div className="max-w-7xl mx-auto py-8 px-4">
            <h1 className="text-2xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 mb-8">
                <div className="bg-white overflow-hidden shadow rounded-lg p-5">
                    <div className="flex items-center">
                        <Users className="h-6 w-6 text-gray-400" />
                        <div className="ml-5">
                            <dt className="text-sm font-medium text-gray-500">Total Users</dt>
                            <dd className="text-lg font-medium text-gray-900">{stats.totalUsers}</dd>
                        </div>
                    </div>
                </div>
                <div className="bg-white overflow-hidden shadow rounded-lg p-5">
                    <div className="flex items-center">
                        <ShoppingBag className="h-6 w-6 text-gray-400" />
                        <div className="ml-5">
                            <dt className="text-sm font-medium text-gray-500">Total Orders</dt>
                            <dd className="text-lg font-medium text-gray-900">{stats.totalOrders}</dd>
                        </div>
                    </div>
                </div>
                <div className="bg-white overflow-hidden shadow rounded-lg p-5">
                    <div className="flex items-center">
                        <DollarSign className="h-6 w-6 text-gray-400" />
                        <div className="ml-5">
                            <dt className="text-sm font-medium text-gray-500">Total Revenue</dt>
                            <dd className="text-lg font-medium text-gray-900">₹{stats.totalRevenue.toFixed(2)}</dd>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white shadow rounded-lg overflow-hidden">
                <div className="border-b border-gray-200">
                    <nav className="-mb-px flex">
                        <button
                            onClick={() => setActiveTab('overview')}
                            className={`${activeTab === 'overview' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} w-1/4 py-4 px-1 text-center border-b-2 font-medium text-sm`}
                        >
                            Overview
                        </button>
                        <button
                            onClick={() => setActiveTab('users')}
                            className={`${activeTab === 'users' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} w-1/4 py-4 px-1 text-center border-b-2 font-medium text-sm`}
                        >
                            Users
                        </button>
                        <button
                            onClick={() => setActiveTab('orders')}
                            className={`${activeTab === 'orders' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} w-1/4 py-4 px-1 text-center border-b-2 font-medium text-sm`}
                        >
                            Orders
                        </button>
                    </nav>
                </div>

                <div className="p-6">
                    {activeTab === 'users' && (
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead>
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joined</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {users.map((user) => (
                                        <tr key={user._id}>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.name}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 uppercase">{user.role}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(user.createdAt).toLocaleDateString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {activeTab === 'orders' && (
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead>
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {orders.map((order) => (
                                        <tr key={order._id}>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order._id.substring(0, 8)}...</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 uppercase">{order.status}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">₹{order.financials.totalPrice}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {activeTab === 'overview' && (
                        <div className="text-center text-gray-500 py-8">
                            Select a tab to view details.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
