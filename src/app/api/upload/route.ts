import { NextResponse } from 'next/server';
import { writeFile } from 'fs/promises';
import { join } from 'path';
import { v4 as uuidv4 } from 'uuid';

export async function POST(request: Request) {
    try {
        const data = await request.formData();
        const file: File | null = data.get('file') as unknown as File;

        if (!file) {
            return NextResponse.json({ success: false, message: 'No file uploaded' }, { status: 400 });
        }

        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        // Make the filename unique to prevent overwriting
        const extension = file.name.split('.').pop() || 'tmp';
        const uniqueFileName = `${uuidv4()}.${extension}`;

        const uploadDir = join(process.cwd(), 'public/uploads');
        const filePath = join(uploadDir, uniqueFileName);

        try {
            await writeFile(filePath, buffer);
        } catch (fsError) {
            console.error("Local file write error:", fsError);
            return NextResponse.json({ success: false, message: 'Error saving file to local storage' }, { status: 500 });
        }

        return NextResponse.json({
            success: true,
            secure_url: `/uploads/${uniqueFileName}`,
            fileName: file.name
        });
    } catch (error) {
        console.error('File Upload API error:', error);
        return NextResponse.json(
            { success: false, message: 'Internal server error during file upload' },
            { status: 500 }
        );
    }
}
