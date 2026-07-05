"use client";

import { createContext, useContext, useState, useRef, useEffect } from "react";

const PlayerContext = createContext();

export function PlayerProvider({ children }) {
  const [songs, setSongs] = useState([]);
  const [currentSong, setCurrentSong] = useState(null);
  const [search, setSearch] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const [currentTime, setCurrentTime] = useState(0);

  function playSong(song) {
    setCurrentSong(song);
    setIsPlaying(true);
  }
  useEffect(() => {
    if (!currentSong) return;
    if (!currentSong.audio) return;

    audioRef.current.src = currentSong.audio;
    audioRef.current.play().catch((error) => {
      console.log(error);
    });
  }, [currentSong]);
  return (
    <PlayerContext.Provider
      value={{
        songs,
        setSongs,
        currentSong,
        setCurrentSong,
        search,
        setSearch,
        isPlaying,
        setIsPlaying,
        playSong,
        audioRef,
        currentTime,
        setCurrentTime,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  return useContext(PlayerContext);
}
