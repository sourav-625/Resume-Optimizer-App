import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    // Read multipart/form-data
    const formData = await request.formData();

    // Get the file and its type
    const file = formData.get("file") as File | null;
    const fileType = formData.get("fileType") as string | null;

    // Validate file
    if (!file) {
      return NextResponse.json(
        {
          success: false,
          message: "No file was provided.",
        },
        { status: 400 }
      );
    }

    // Validate file type
    if (fileType !== "A" && fileType !== "B") {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid file type. Expected A or B.",
        },
        { status: 400 }
      );
    }

    console.log("File type:", fileType);
    console.log("File name:", file.name);
    console.log("File size:", file.size);
    console.log("File MIME type:", file.type);

    // Convert the file into a Buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    /*
     * Do whatever you need with the file here.
     *
     * Examples:
     * - Save to disk
     * - Upload to S3
     * - Upload to Cloudinary
     * - Store in a database
     * - Send to a Python/ML backend
     * - Parse CSV/Excel/etc.
     */

    console.log("Received bytes:", buffer.length);

    return NextResponse.json({
      success: true,
      message: `File ${fileType} uploaded successfully.`,
      file: {
        name: file.name,
        size: file.size,
        type: file.type,
      },
    });
  } catch (error) {
    console.error("Upload error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to upload file.",
      },
      { status: 500 }
    );
  }
}
