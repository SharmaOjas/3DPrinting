'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="max-w-md w-full text-center">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">Something went wrong!</h1>
                <p className="text-gray-600 mb-8">
                    We apologize for the inconvenience. An unexpected error has occurred.
                </p>
                <div className="flex flex-col space-y-4">
                    <button
                        onClick={() => reset()}
                        className="w-full bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 font-medium"
                    >
                        Try again
                    </button>
                    <Link
                        href="/"
                        className="w-full bg-white text-gray-700 border border-gray-300 px-4 py-2 rounded-md hover:bg-gray-50 font-medium"
                    >
                        Go back home
                    </Link>
                </div>
            </div>
        </div>
    );
}
