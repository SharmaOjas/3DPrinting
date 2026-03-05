'use client';

import { useState } from 'react';
import { Upload } from 'lucide-react';

export default function FileUpload({ onUpload }: { onUpload: (url: string, filename: string) => void }) {
    const [uploading, setUploading] = useState(false);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);

        try {
            const formData = new FormData();
            formData.append('file', file);

            // Upload directly to local API route
            const uploadRes = await fetch('/api/upload', {
                method: 'POST',
                body: formData,
            });

            if (!uploadRes.ok) throw new Error('Failed to upload file');

            const data = await uploadRes.json();

            if (data.success) {
                // Send the local URL back so the ThreeViewer can render it
                onUpload(data.secure_url, file.name);
            } else {
                throw new Error(data.message || 'Error from upload endpoint');
            }
        } catch (error) {
            console.error('Upload failed', error);
            alert('Upload failed. Check console for details.');
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="flex items-center justify-center w-full">
            <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="w-8 h-8 mb-4 text-gray-500" />
                    <p className="mb-2 text-sm text-gray-500">
                        <span className="font-semibold">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-xs text-gray-500">STL, OBJ (MAX. 50MB)</p>
                </div>
                <input type="file" className="hidden" accept=".stl,.obj" onChange={handleFileChange} disabled={uploading} />
            </label>
            {uploading && <p className="ml-4 text-indigo-600">Uploading...</p>}
        </div>
    );
}
