import Image from "next/image";

export default function SearchDropdown({ songs, search }) {
  if (!search) return null;

  const filteredSongs = songs.filter((song) => {
    return (
      song.title.toLowerCase().includes(search.toLowerCase()) ||
      song.artist.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="absolute top-full left-0 mt-2 w-full bg-zinc-900 rounded-lg shadow-lg overflow-hidden z-50">
      {filteredSongs.length === 0 ? (
        <p className="p-4 text-gray-400">No songs found</p>
      ) : (
        filteredSongs.map((song) => (
          <div
            key={song._id}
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
        ))
      )}
    </div>
  );
}
