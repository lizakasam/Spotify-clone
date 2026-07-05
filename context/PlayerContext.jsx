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
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);

  function playSong(song) {
    setCurrentSong(song);
    setIsPlaying(true);
  }
  function togglePlayPause() {
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  }
  useEffect(() => {
    if (!currentSong || !audioRef.current) return;

    if (!currentSong.audio) {
      audioRef.current.pause();
      audioRef.current.src = "";
      audioRef.current.load();

      setCurrentTime(0);
      setDuration(0);
      setIsPlaying(false);
      return;
    }

    audioRef.current.src = currentSong.audio;

    audioRef.current.play().catch((err) => {
      console.log(err);
    });

    setIsPlaying(true);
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
        duration,
        setDuration,
        togglePlayPause,
        volume,
        setVolume,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  return useContext(PlayerContext);
}
