export default function Library() {
  return (
    <div className="flex h-screen gap-2">
      <div className="bg-zinc-900 w-[350px] rounded-xl p-4 ml-2">
        Your Library
      </div>

      <div className="bg-zinc-800 flex-1 rounded-xl p-4 mr-2">
        Trending Songs
      </div>
    </div>
  );
}
