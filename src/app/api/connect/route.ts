import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase();

    const body = await request.json();
    const { email, feed } = body

    if (!email) {
      return NextResponse.json(
        { success: false, error: "email is required" },
        { status: 500 }
      );
    }
    if(!feed) {
         return NextResponse.json(
           { success: false, error: "feedback is required" },
           { status: 500 }
         );
    }

    return NextResponse.json(
      {
        success: true,
        body: body,
        message: 'added your feedback'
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
