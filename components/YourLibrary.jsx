"use client";
import { useState } from "react";
import Songcard from "./Songcard";
import Player from "./BottomPlayer";

export default function Library() {
  const [currentSong, setCurrentSong] = useState(null);
  const songs = [
    {
      id: 1,
      title: "The Abyss",
      artist: "The Weeknd",
      image: "/covers/abyss.jpg",
    },
    {
      id: 2,
      title: "Is There Someone Else?",
      artist: "The Weeknd",
      image: "/covers/is-there-someone-else.jpg",
    },
    {
      id: 3,
      title: "The Color Violet",
      artist: "Tory Lanez",
      image: "/covers/color-violet.jpg",
    },
    {
      id: 4,
      title: "Dark Red",
      artist: "Steve Lacy",
      image: "/covers/dark-red.jpg",
    },
  ];
  return (
    <div className="h-screen bg-black text-white overflow-hidden">
      <div className="flex h-[calc(100vh-96px)] gap-2 p-2">
        <div className="bg-zinc-900 w-[300px] rounded-xl p-4 overflow-y-auto">
          Your Library
        </div>

        <div className="bg-zinc-800 flex-1 rounded-xl p-4 overflow-y-auto">
          <h2>Trending Songs</h2>

          <div className="grid grid-cols-4 gap-4 mt-4">
            {songs.map((song) => (
              <Songcard
                key={song.id}
                title={song.title}
                artist={song.artist}
                image={song.image}
                onClick={() => setCurrentSong(song)}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 w-full z-50">
        <Player currentSong={currentSong} />
      </div>
    </div>
  );
}
