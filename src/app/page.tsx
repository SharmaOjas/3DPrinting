import Link from 'next/link';
import { Printer, Upload, DollarSign } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative isolate px-6 pt-14 lg:px-8">
        <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Your 3D Designs, <span className="text-indigo-600">Printed & Delivered</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Upload your STL files, get instant price estimates, and have them printed by our professional in-house 3D printing facility.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/dashboard/buyer/create-order"
                className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Start Printing
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 pb-24">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-indigo-600">How it works</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            From Digital File to Physical Object
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-3 lg:gap-y-16">
            <div className="relative pl-16">
              <dt className="text-base font-semibold leading-7 text-gray-900">
                <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600">
                  <Upload className="h-6 w-6 text-white" aria-hidden="true" />
                </div>
                Upload Your Model
              </dt>
              <dd className="mt-2 text-base leading-7 text-gray-600">
                Simply upload your .STL or .OBJ file. Our system analyzes it for printability and volume.
              </dd>
            </div>
            <div className="relative pl-16">
              <dt className="text-base font-semibold leading-7 text-gray-900">
                <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600">
                  <Printer className="h-6 w-6 text-white" aria-hidden="true" />
                </div>
                Professional Quality
              </dt>
              <dd className="mt-2 text-base leading-7 text-gray-600">
                Our in-house experts use high-end industrial printers to ensure your designs are printed perfectly every time.
              </dd>
            </div>
            <div className="relative pl-16">
              <dt className="text-base font-semibold leading-7 text-gray-900">
                <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600">
                  <DollarSign className="h-6 w-6 text-white" aria-hidden="true" />
                </div>
                Secure Payment
              </dt>
              <dd className="mt-2 text-base leading-7 text-gray-600">
                Pay securely via Razorpay. We offer competitive transparent pricing based on material and volume.
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
