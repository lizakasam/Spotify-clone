import Songcard from "./Songcard";

export default function Library() {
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
    <div className="flex h-screen gap-2">
      <div className="bg-zinc-900 w-[300px] rounded-xl p-4 ml-2">
        Your Library
      </div>

      <div className="bg-zinc-800 flex-1 rounded-xl p-4 mr-2">
        Trending Songs
        <div className="grid grid-cols-4 gap-4 mt-4">
          {songs.map((song) => (
            <Songcard
              key={song.id}
              title={song.title}
              artist={song.artist}
              image={song.image}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
