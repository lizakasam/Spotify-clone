import mongoose from "mongoose";

const SongSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

  artist: {
    type: String,
    required: true,
  },

  cover: {
    type: String,
    required: true,
  },

  audio: {
    type: String,
    required: true,
  },

  duration: {
    type: Number,
    required: true,
  },
});

export default mongoose.models.Song || mongoose.model("Song", SongSchema);
