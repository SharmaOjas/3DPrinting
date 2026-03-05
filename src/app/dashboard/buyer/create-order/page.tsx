'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import FileUpload from '@/components/FileUpload';
import ThreeViewer from '@/components/ThreeViewer';
import { useSession } from 'next-auth/react';
import Script from 'next/script';



function CreateOrderContent() {
    const { data: session } = useSession();
    const router = useRouter();

    const [step, setStep] = useState(1);
    const [fileUrl, setFileUrl] = useState('');
    const [fileName, setFileName] = useState('');
    const [volume, setVolume] = useState(0); // cm3
    const [estimatedWeight, setEstimatedWeight] = useState(0); // grams

    const [material, setMaterial] = useState('PLA');
    const [color, setColor] = useState('White');
    const [infill, setInfill] = useState(20);
    const [layerHeight, setLayerHeight] = useState(0.2);

    const [loading, setLoading] = useState(false);

    // Constants
    const DENSITY_PLA = 1.24; // g/cm3
    const IN_HOUSE_PRICE_PER_GRAM = 5; // Flat rate for in-house printing

    useEffect(() => {
        if (volume > 0) {
            setEstimatedWeight(volume * DENSITY_PLA);
        }
    }, [volume]);

    const handleUpload = (url: string, name: string) => {
        setFileUrl(url);
        setFileName(name);
    };

    const handleVolumeCalculated = (vol: number) => {
        setVolume(vol);
    };

    const calculatePrice = () => {
        const materialCost = estimatedWeight * IN_HOUSE_PRICE_PER_GRAM;
        return Math.round(materialCost);
    };

    const handlePayment = async () => {
        setLoading(true);

        const price = calculatePrice();

        try {
            // 1. Create Razorpay Order
            const orderRes = await fetch('/api/payments/create-order', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ amount: price }),
            });
            const orderData = await orderRes.json();

            // 2. Open Razorpay Modal
            const options = {
                key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
                amount: orderData.amount,
                currency: orderData.currency,
                name: 'PrintHub',
                description: `3D Print Order - ${fileName}`,
                order_id: orderData.id,
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                handler: async function (response: any) {
                    // 3. Create Order in DB on success
                    await createOrderInDb(response, price);
                },
                prefill: {
                    name: session?.user?.name,
                    email: session?.user?.email,
                },
                theme: {
                    color: '#4f46e5',
                },
            };

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const rzp = new (window as any).Razorpay(options);
            rzp.open();
        } catch (error) {
            console.error('Payment failed', error);
            alert('Payment initialization failed');
        } finally {
            setLoading(false);
        }
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const createOrderInDb = async (paymentResponse: any, totalPrice: number) => {
        try {
            const res = await fetch('/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    fileUrl,
                    fileName,
                    printSettings: { material, color, infill, layerHeight },
                    specs: { volume, estimatedWeight },
                    financials: {
                        pricePerGram: IN_HOUSE_PRICE_PER_GRAM,
                        materialCost: estimatedWeight * IN_HOUSE_PRICE_PER_GRAM,
                        totalPrice,
                    },
                    paymentInfo: {
                        razorpayOrderId: paymentResponse.razorpay_order_id,
                        razorpayPaymentId: paymentResponse.razorpay_payment_id,
                        status: 'paid',
                    },
                }),
            });

            if (res.ok) {
                router.push('/dashboard/buyer/orders');
            } else {
                alert('Order creation failed after payment. Please contact support.');
            }
        } catch (error) {
            console.error('Order creation error', error);
        }
    };

    return (
        <div className="max-w-4xl mx-auto py-8 px-4">
            <Script src="https://checkout.razorpay.com/v1/checkout.js" />

            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Create New Order</h1>
                <div className="mt-4 flex items-center justify-between text-sm font-medium text-gray-500">
                    <span className={step >= 1 ? 'text-indigo-600' : ''}>1. Upload</span>
                    <span className={step >= 2 ? 'text-indigo-600' : ''}>2. Settings</span>
                    <span className={step >= 3 ? 'text-indigo-600' : ''}>3. Review & Pay</span>
                </div>
                <div className="mt-2 h-2 bg-gray-200 rounded-full">
                    <div
                        className="h-2 bg-indigo-600 rounded-full transition-all duration-300"
                        style={{ width: `${(step / 3) * 100}%` }}
                    />
                </div>
            </div>

            {step === 1 && (
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h2 className="text-lg font-medium mb-4">Upload Model</h2>
                        <FileUpload onUpload={handleUpload} />
                    </div>

                    {fileUrl && (
                        <div className="bg-white p-6 rounded-lg shadow">
                            <h2 className="text-lg font-medium mb-4">Preview</h2>
                            <ThreeViewer url={fileUrl} onVolumeCalculated={handleVolumeCalculated} />
                            {volume > 0 && (
                                <div className="mt-4 p-4 bg-blue-50 text-blue-700 rounded-md">
                                    <p>Estimated Volume: {volume.toFixed(2)} cm³</p>
                                    <p>Estimated Weight (PLA): {estimatedWeight.toFixed(2)} g</p>
                                </div>
                            )}
                            <div className="mt-6 flex justify-end">
                                <button
                                    onClick={() => setStep(2)}
                                    className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
                                >
                                    Next: Print Settings
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {step === 2 && (
                <div className="bg-white p-6 rounded-lg shadow space-y-6">
                    <h2 className="text-lg font-medium">Print Settings</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Material</label>
                            <select
                                value={material}
                                onChange={(e) => setMaterial(e.target.value)}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            >
                                <option value="PLA">PLA</option>
                                <option value="ABS">ABS</option>
                                <option value="PETG">PETG</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Color</label>
                            <select
                                value={color}
                                onChange={(e) => setColor(e.target.value)}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            >
                                <option value="White">White</option>
                                <option value="Black">Black</option>
                                <option value="Grey">Grey</option>
                                <option value="Red">Red</option>
                                <option value="Blue">Blue</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Infill (%)</label>
                            <input
                                type="number"
                                value={infill}
                                onChange={(e) => setInfill(Number(e.target.value))}
                                min="0"
                                max="100"
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Layer Height (mm)</label>
                            <select
                                value={layerHeight}
                                onChange={(e) => setLayerHeight(Number(e.target.value))}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            >
                                <option value={0.1}>0.1 (Fine)</option>
                                <option value={0.2}>0.2 (Standard)</option>
                                <option value={0.3}>0.3 (Draft)</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex justify-between mt-6">
                        <button
                            onClick={() => setStep(1)}
                            className="text-gray-600 px-4 py-2 hover:text-gray-900"
                        >
                            Back
                        </button>
                        <button
                            onClick={() => setStep(3)}
                            className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
                        >
                            Next: Review & Pay
                        </button>
                    </div>
                </div>
            )}

            {step === 3 && (
                <div className="bg-white p-6 rounded-lg shadow space-y-6">
                    <h2 className="text-xl font-bold">Order Summary</h2>

                    <div className="border-t border-gray-200 py-4 space-y-2">
                        <div className="flex justify-between">
                            <span className="text-gray-600">File</span>
                            <span className="font-medium">{fileName}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Material</span>
                            <span className="font-medium">{material} - {color}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Printing Service</span>
                            <span className="font-medium">In-House Quality Printing</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Estimated Weight</span>
                            <span className="font-medium">{estimatedWeight.toFixed(2)}g</span>
                        </div>
                    </div>

                    <div className="border-t border-gray-200 py-4">
                        <div className="flex justify-between text-lg font-bold">
                            <span>Total Amount</span>
                            <span>₹{calculatePrice()}</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">Calculated at ₹{IN_HOUSE_PRICE_PER_GRAM}/gram including all fees.</p>
                    </div>

                    <div className="flex justify-between mt-6">
                        <button
                            onClick={() => setStep(2)}
                            className="text-gray-600 px-4 py-2 hover:text-gray-900"
                        >
                            Back
                        </button>
                        <button
                            onClick={handlePayment}
                            disabled={loading}
                            className="bg-indigo-600 text-white px-8 py-3 rounded-md hover:bg-indigo-700 font-medium disabled:bg-gray-400"
                        >
                            {loading ? 'Processing...' : 'Pay Now'}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default function CreateOrderPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <CreateOrderContent />
        </Suspense>
    );
}
