import {
  Home,
  Search,
  Users,
  Inbox,
  ChevronLeft,
  ChevronRight,
  Ellipsis,
} from "lucide-react";
import SearchDropdown from "./SearchDropdown";
import { usePlayer } from "@/context/PlayerContext";
import { useRef, useEffect, useState } from "react";

export default function Navbar() {
  const { songs, search, setSearch, setCurrentSong } = usePlayer();
  const dropdownRef = useRef(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  useEffect(() => {
    function handleClick(event) {
      if (!dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, []);
  return (
    <nav className="flex items-center justify-between px-4 py-3 bg-black text-white">
      {/*leftside options*/}
      <div className="flex items-center gap-4">
        <Ellipsis />
        <ChevronLeft />
        <ChevronRight />
      </div>
      {/*centre home button*/}
      <div className="flex items-center gap-3 ">
        <div className="p-3 rounded-full bg-zinc-800">
          <Home className="text-zinc-400" />
        </div>
      </div>
      {/*searchbar*/}
      <div className="relative" ref={dropdownRef}>
        <div className="flex items-center rounded-full px-4 py-3 bg-zinc-800 w-[500px] ">
          <Search className="text-zinc-400" />
          <input
            type="text"
            placeholder="What do you want to play?"
            value={search}
            onChange={(e) => {
              const songEntered = e.target.value;
              setSearch(songEntered);
              if (songEntered.trim()) {
                setIsDropdownOpen(true);
              } else {
                setIsDropdownOpen(false);
              }
            }}
            className="bg-transparent outline-none ml-3 flex-1"
          ></input>
          <div className="w-px h-6 bg-gray-400 mr-2"></div>
          <Inbox />
        </div>
        <SearchDropdown isDropdownOpen={isDropdownOpen} />
      </div>
      {/*login-signup button*/}
      <div className="flex items-center ">
        <div className="w-px h-6 bg-zinc-300 mr-8"></div>
        <button className="text-zinc-400 font-bold mr-4">Sign up</button>
        <button className="bg-white text-black font-bold rounded-full w-[85px] py-3">
          Log in
        </button>
      </div>
    </nav>
  );
}
