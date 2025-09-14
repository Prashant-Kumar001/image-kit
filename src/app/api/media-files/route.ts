import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import MediaFile from "@/models/MediaFile";

export async function GET(request: NextRequest) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(request.url);
    const mediaType = searchParams.get("type"); 
    const limit = parseInt(searchParams.get("limit") || "50");
    const skip = parseInt(searchParams.get("skip") || "0");

    const query = mediaType ? { mediaType } : {};

    const files = await MediaFile.find(query)
      .sort({ uploadedAt: -1 })
      .limit(limit)
      .skip(skip)
      .lean();

    const totalCount = await MediaFile.countDocuments(query);

    return NextResponse.json({
      success: true,
      files,
      totalCount,
      hasMore: skip + limit < totalCount,
    });
  } catch (error) {
    console.error("Error fetching media files:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch files" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase();

    const body = await request.json();

    const requiredFields = ["fileId", "url", "fileType"];
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { success: false, error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    const existingFile = await MediaFile.findOne({ fileId: body.fileId });
    if (existingFile) {
      return NextResponse.json(
        { success: false, error: "File already exists" },
        { status: 409 }
      );
    }

    const mediaFile = new MediaFile({
      fileId: body.fileId,
      title: body.title,
      description: body.description || "",
      url: body.url,
      thumbnailUrl: body.thumbnailUrl || body.url,
      fileType: body.fileType,
      size: body.size,
      width: body.width,
      height: body.height,
      tags: body.tags || [],
    });

    const savedFile = await mediaFile.save() ;

    return NextResponse.json(
      {
        success: true,
        file: savedFile,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to save file" },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    await connectToDatabase();

    const body = await request.json();
    const { fileId, ...updateData } = body;

    if (!fileId) {
      return NextResponse.json(
        { success: false, error: "fileId is required" },
        { status: 400 }
      );
    }

    const updatedFile = await MediaFile.findOneAndUpdate(
      { fileId },
      { ...updateData, updatedAt: new Date() },
      { new: true, runValidators: true }
    );

    if (!updatedFile) {
      return NextResponse.json(
        { success: false, error: "File not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      file: updatedFile,
    });
  } catch (error) {
    console.error("Error updating media file:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update file" },
      { status: 500 }
    );
  }
}



export async function DELETE(request: NextRequest) {
  try {
    await connectToDatabase();
    const body = await request.json();
    const { fileId } = body;
    const deletedFile = await MediaFile.findOneAndDelete({
      fileId: fileId,
    });
    if (!deletedFile) {
      return NextResponse.json(
        { success: false, error: "File not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({
      success: true,
      message: "File deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting media file:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete file" },
      { status: 500 }
    );
  }
}

