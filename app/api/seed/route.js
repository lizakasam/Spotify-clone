import connectDB from "@/lib/mongodb";
import Song from "@/models/Song";
import songs from "@/data/songs";

export async function POST() {
  try {
    await connectDB();
    await Song.deleteMany({});
    await Song.insertMany(songs);

    return Response.json({
      success: true,
      message: "Successfully seeded database.",
      count: songs.length,
    });
  } catch (error) {
    return Response.json({
      success: false,
      message: error.message,
    });
  }
}
