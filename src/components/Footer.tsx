import Link from 'next/link';
import { Mail, Phone, MapPin, Github, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand & Mission */}
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="flex items-center">
                            <span className="text-2xl font-bold text-indigo-600">PrintHub</span>
                        </Link>
                        <p className="mt-4 text-sm text-gray-500 leading-relaxed">
                            Professional in-house 3D printing services. Our mission is to make custom manufacturing accessible to everyone.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">Services</h3>
                        <ul className="mt-4 space-y-2">
                            <li>
                                <Link href="/dashboard/buyer/create-order" className="text-sm text-gray-500 hover:text-indigo-600">
                                    Start Printing
                                </Link>
                            </li>
                            <li>
                                <Link href="/dashboard/buyer/orders" className="text-sm text-gray-500 hover:text-indigo-600">
                                    Track Orders
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">Support</h3>
                        <ul className="mt-4 space-y-2">
                            <li>
                                <Link href="#" className="text-sm text-gray-500 hover:text-indigo-600">
                                    Help Center
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-sm text-gray-500 hover:text-indigo-600">
                                    Terms of Service
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-sm text-gray-500 hover:text-indigo-600">
                                    Privacy Policy
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">Contact Us</h3>
                        <ul className="mt-4 space-y-2">
                            <li className="flex items-center text-sm text-gray-500">
                                <Mail className="h-4 w-4 mr-2" />
                                support@printhub.com
                            </li>
                            <li className="flex items-center text-sm text-gray-500">
                                <Phone className="h-4 w-4 mr-2" />
                                +1 (555) 000-0000
                            </li>
                            <li className="flex items-center text-sm text-gray-500">
                                <MapPin className="h-4 w-4 mr-2" />
                                123 Maker St, Print City
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-sm text-gray-400">
                        &copy; {new Date().getFullYear()} PrintHub Inc. All rights reserved.
                    </p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link href="#" className="text-gray-400 hover:text-indigo-600">
                            <Twitter className="h-5 w-5" />
                        </Link>
                        <Link href="#" className="text-gray-400 hover:text-indigo-600">
                            <Linkedin className="h-5 w-5" />
                        </Link>
                        <Link href="#" className="text-gray-400 hover:text-indigo-600">
                            <Github className="h-5 w-5" />
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
