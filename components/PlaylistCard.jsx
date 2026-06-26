import Image from "next/image";
import { Music2 } from "lucide-react";

export default function PlaylistCard({ title, description, image }) {
  return (
    <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-800 cursor-pointer transition">
      <div className="h-12 w-12 rounded-md overflow-hidden bg-zinc-700 flex items-center justify-center">
        {image ? (
          <Image
            src={image}
            alt={title}
            width={48}
            height={48}
            className="h-full w-full object-cover"
          />
        ) : (
          <Music2 size={22} />
        )}
      </div>

      <div>
        <h3 className="text-white font-medium">{title}</h3>

        <p className="text-xs text-gray-400">Playlist • {description}</p>
      </div>
    </div>
  );
}
