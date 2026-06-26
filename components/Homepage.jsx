"use client";
import { useState } from "react";
import Songcard from "./Songcard";
import Player from "./BottomPlayer";
import PlaylistCard from "./PlaylistCard";
import SongSection from "./SongSection";
import { Plus, Search, ArrowDownWideNarrow } from "lucide-react";

export default function Library() {
  const [currentSong, setCurrentSong] = useState(null);
  const playlists = [
    {
      id: 1,
      title: "Liked Songs",
      description: "120 songs",
    },
    {
      id: 2,
      title: "Coding Beats",
      description: "15 songs",
      image: "/covers/abyss.jpg",
    },
    {
      id: 3,
      title: "Late Night",
      description: "8 songs",
      image: "/covers/color-violet.jpg",
    },
    {
      id: 4,
      title: "Workout Mix",
      description: "23 songs",
      image: "/covers/dark-red.jpg",
    },
  ];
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
        <div className="bg-zinc-900 w-[300px] rounded-xl p-4 flex flex-col">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold mb-4">Your Library</h2>

            <button className="bg-zinc-800 rounded-full py-2 px-4 text-sm hover:bg-zinc-700 transition mb-4 w-fit">
              <Plus />
            </button>
          </div>
          <div className="flex items-center justify-between mb-4">
            <button className="p-2 rounded-full hover:bg-zinc-800 transition">
              <Search size={18} className="text-gray-400" />
            </button>

            <button className="flex items-center gap-2 text-sm text-gray-400 hover:text-white">
              <ArrowDownWideNarrow size={16} />
              Recents
            </button>
          </div>
          <div className="space-y-3 overflow-y-auto">
            {playlists.map((playlist) => (
              <PlaylistCard
                key={playlist.id}
                title={playlist.title}
                description={playlist.description}
                image={playlist.image}
              />
            ))}
          </div>
        </div>

        <div className="bg-zinc-800 flex-1 rounded-xl p-4 overflow-y-auto">
          <SongSection title="Trending Songs">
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
          </SongSection>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 w-full z-50">
        <Player currentSong={currentSong} />
      </div>
    </div>
  );
}
