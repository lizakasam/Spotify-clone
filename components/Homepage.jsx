"use client";
import { useState, useEffect } from "react";
import Songcard from "./Songcard";
import Player from "./BottomPlayer";
import PlaylistCard from "./PlaylistCard";
import SongSection from "./SongSection";
import { Plus, Search, ArrowDownWideNarrow } from "lucide-react";
import { usePlayer } from "@/context/PlayerContext";

export default function Library({}) {
  const { search } = usePlayer();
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
  async function fetchSongs() {
    try {
      const res = await fetch("/api/songs");

      const data = await res.json();

      if (data.success) {
        setSongs(data.songs);
      }
    } catch (error) {
      console.log(error);
    }
  }
  const [songs, setSongs] = useState([]);
  const filteredSongs = songs.filter((song) => {
    return (
      song.title.toLowerCase().includes(search.toLowerCase()) ||
      song.artist.toLowerCase().includes(search.toLowerCase())
    );
  });
  useEffect(() => {
    fetchSongs();
  }, []);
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
              {filteredSongs.length === 0 ? (
                <p className="text-gray-400 mt-8 text-center">
                  No songs found.
                </p>
              ) : (
                filteredSongs.map((song) => (
                  <Songcard
                    key={song._id}
                    title={song.title}
                    artist={song.artist}
                    image={song.cover}
                    onClick={() => setCurrentSong(song)}
                  />
                ))
              )}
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
