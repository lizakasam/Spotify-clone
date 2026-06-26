import connectDB from "@/lib/mongodb";
import Song from "@/models/Song";

export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();

    const song = await Song.create(body);

    return Response.json({
      success: true,
      song,
    });
  } catch (error) {
    return Response.json({
      success: false,
      message: error.message,
    });
  }
}

export async function GET() {
  try {
    await connectDB();

    const songs = await Song.find();

    return Response.json({
      success: true,
      songs,
    });
  } catch (error) {
    return Response.json({
      success: false,
      message: error.message,
    });
  }
}
