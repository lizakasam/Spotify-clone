import Image from "next/image";
import { Play } from "lucide-react";

export default function SongCard(props) {
  return (
    <div
      onClick={props.onClick}
      className="p-4 rounded-lg hover:bg-zinc-700 transition-all duration-300 cursor-pointer group"
    >
      <div className="relative">
        <Image
          src={props.image}
          alt={props.title}
          width={200}
          height={200}
          className="rounded-lg w-full"
        />

        <button className="hidden group-hover:block absolute bottom-3 right-3 bg-green-500 p-3 rounded-full cursor-pointer hover:bg-green-400 hover:scale-110 transition-transform duration-200">
          <Play fill="black" size={20} strokeWidth={0} />
        </button>
      </div>

      <h3 className="mt-2 font-semibold">{props.title}</h3>

      <p className="text-sm text-gray-400">{props.artist}</p>
    </div>
  );
}
