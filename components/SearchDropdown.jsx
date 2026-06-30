import Image from "next/image";
import { usePlayer } from "@/context/PlayerContext";

export default function SearchDropdown({ isDropdownOpen }) {
  const { songs, search, setSearch, setCurrentSong } = usePlayer();

  if (!search.trim() || isDropdownOpen == false) return null;

  const filteredSongs = songs.filter(
    (song) =>
      song.title.toLowerCase().includes(search.toLowerCase()) ||
      song.artist.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="absolute top-full mt-2 w-full bg-zinc-900 rounded-xl shadow-xl z-50 overflow-hidden">
      {filteredSongs.map((song) => (
        <div
          key={song._id}
          onClick={() => {
            setCurrentSong(song);
            setSearch("");
          }}
          className="flex items-center gap-3 p-3 hover:bg-zinc-800 cursor-pointer"
        >
          <Image
            src={song.cover}
            alt={song.title}
            width={45}
            height={45}
            className="rounded"
          />

          <div>
            <p className="font-medium">{song.title}</p>
            <p className="text-sm text-gray-400">{song.artist}</p>
          </div>
        </div>
      ))}

      {filteredSongs.length === 0 && (
        <p className="p-4 text-gray-400">No songs found</p>
      )}
    </div>
  );
}
