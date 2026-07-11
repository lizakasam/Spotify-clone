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
  const [previousVolume, setPreviousVolume] = useState(1);
  const [repeatMode, setRepeatMode] = useState(0);
  const [isShuffle, setIsShuffle] = useState(false);
  const [likedSongs, setLikedSongs] = useState([]);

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

  function nextSong() {
    if (songs.length === 0 || !currentSong) return;

    const currentIndex = songs.findIndex(
      (song) => song._id === currentSong._id,
    );

    if (isShuffle) {
      const playableSongs = songs.filter((song) => song.audio);

      if (playableSongs.length <= 1) {
        return;
      }

      let randomIndex = Math.floor(Math.random() * songs.length);

      while (randomIndex === currentIndex || !songs[randomIndex].audio) {
        randomIndex = Math.floor(Math.random() * songs.length);
      }

      playSong(songs[randomIndex]);
      return;
    }

    let nextIndex = currentIndex;

    do {
      nextIndex = (nextIndex + 1) % songs.length;
    } while (!songs[nextIndex].audio);

    playSong(songs[nextIndex]);
  }

  function previousSong() {
    if (songs.length === 0 || !currentSong) return;

    const currentIndex = songs.findIndex(
      (song) => song._id === currentSong._id,
    );

    let previousIndex = currentIndex;

    do {
      previousIndex = (previousIndex - 1 + songs.length) % songs.length;
    } while (!songs[previousIndex].audio);

    playSong(songs[previousIndex]);
  }
  function toggleMute() {
    if (volume === 0) {
      audioRef.current.volume = previousVolume;
      setVolume(previousVolume);
    } else {
      setPreviousVolume(volume);
      audioRef.current.volume = 0;
      setVolume(0);
    }
  }
  {
    /*Keyboard control*/
  }
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.target.tagName === "INPUT") return;

      switch (event.key) {
        case " ":
          event.preventDefault();
          togglePlayPause();
          break;

        case "ArrowRight":
          nextSong();
          break;

        case "ArrowLeft":
          previousSong();
          break;

        default:
          break;
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isPlaying, currentSong, songs]);
  {
    /*Repeat songs or playlist*/
  }
  function toggleRepeat() {
    setRepeatMode((prev) => (prev + 1) % 3);
  }
  function handleSongEnd() {
    if (songs.length === 0 || !currentSong) return;

    const currentIndex = songs.findIndex(
      (song) => song._id === currentSong._id,
    );

    // Repeat One
    if (repeatMode === 2) {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
      return;
    }

    // Repeat Playlist
    if (repeatMode === 1) {
      nextSong();
      return;
    }

    // Repeat Off
    if (currentIndex === songs.length - 1) {
      setIsPlaying(false);
      return;
    }

    nextSong();
  }

  {
    /*Shuffle */
  }
  function toggleShuffle() {
    setIsShuffle((prev) => !prev);
  }

  function toggleLike(song) {
    const isLiked = likedSongs.some((likedSong) => likedSong._id === song._id);
    if (isLiked) {
      setLikedSongs(
        likedSongs.filter((likedSong) => likedSong._id !== song._id),
      );
    } else {
      setLikedSongs([...likedSongs, song]);
    }
  }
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
        nextSong,
        previousSong,
        previousVolume,
        setPreviousVolume,
        toggleMute,
        repeatMode,
        toggleRepeat,
        handleSongEnd,
        isShuffle,
        setIsShuffle,
        toggleShuffle,
        likedSongs,
        setLikedSongs,
        toggleLike,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  return useContext(PlayerContext);
}
