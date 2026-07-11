"use client";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  ListMusic,
  MonitorSpeaker,
  Volume2,
  VolumeX,
  Volume1,
  CirclePlus,
  CircleCheck,
  Check,
} from "lucide-react";
import { usePlayer } from "@/context/PlayerContext";

export default function Player() {
  const [activeRightButton, setActiveRightButton] = useState(null);
  const {
    currentSong,
    audioRef,
    currentTime,
    setCurrentTime,
    duration,
    setDuration,
    isPlaying,
    setIsPlaying,
    togglePlayPause,
    volume,
    setVolume,
    nextSong,
    previousSong,
    toggleMute,
    repeatMode,
    toggleRepeat,
    handleSongEnd,
    toggleShuffle,
    isShuffle,
    likedSongs,
    setLikedSongs,
    toggleLike,
  } = usePlayer();
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;
  const progressBarRef = useRef(null);
  const [isHoveringProgress, setIsHoveringProgress] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const volumeBarRef = useRef(null);
  const [isHoveringVolume, setIsHoveringVolume] = useState(false);
  const volumePercentage = volume * 100;
  {
    /*Playbar handling fnctns*/
  }
  function formatTime(currentTime) {
    const minutes = Math.floor(currentTime / 60);
    const seconds = Math.floor(currentTime % 60)
      .toString()
      .padStart(2, "0");
    return `${minutes}:${seconds}`;
  }
  function handleSeek(event) {
    const rect = progressBarRef.current.getBoundingClientRect();

    const clickPosition = event.clientX - rect.left;

    const percentage = Math.max(0, Math.min(clickPosition / rect.width, 1));

    const newTime = percentage * duration;

    audioRef.current.currentTime = newTime;

    setCurrentTime(newTime);
  }
  {
    /*Volume controls*/
  }
  function handleVolume(event) {
    const rect = volumeBarRef.current.getBoundingClientRect();

    const clickPosition = event.clientX - rect.left;

    const percentage = Math.max(0, Math.min(clickPosition / rect.width, 1));

    audioRef.current.volume = percentage;

    setVolume(percentage);
  }
  function handleMouseDown(event) {
    setIsDragging(true);
    handleSeek(event);
  }
  useEffect(() => {
    if (!isDragging) return;

    function handleMouseMove(event) {
      handleSeek(event);
    }

    function handleMouseUp() {
      setIsDragging(false);
    }

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging]);

  function renderVolumeIcon() {
    if (volume === 0) {
      return (
        <VolumeX
          size={18}
          className="text-gray-400 hover:text-white hover:scale-105 transition cursor-pointer"
        />
      );
    }

    if (volume < 0.5) {
      return (
        <Volume1
          size={18}
          className="text-gray-400 hover:text-white hover:scale-105 transition cursor-pointer"
        />
      );
    }

    return (
      <Volume2
        size={18}
        className="text-gray-400 hover:text-white hover:scale-105 transition cursor-pointer"
      />
    );
  }

  const isLiked = currentSong
    ? likedSongs.some((song) => song._id === currentSong._id)
    : false;
  return (
    <div className="h-24 bg-black border-t border-zinc-800 px-4 flex items-center justify-between text-white">
      {/* Song details */}
      <div className="w-[30%] flex items-center gap-3 cursor-pointer">
        {currentSong ? (
          <>
            <Image
              src={currentSong.cover}
              alt={currentSong.title}
              width={56}
              height={56}
              className="rounded-md"
            />

            <div className="flex items-center gap-3">
              <div className="leading-tight">
                <p className="text-sm font-semibold">{currentSong.title}</p>
                <p className="text-xs text-gray-400">{currentSong.artist}</p>
              </div>

              <button
                onClick={() => toggleLike(currentSong)}
                className="transition-transform hover:scale-110"
              >
                {isLiked ? (
                  <div className="w-[18px] h-[18px] rounded-full bg-[#1DB954] flex items-center justify-center">
                    <Check size={12} strokeWidth={3} className="text-black" />
                  </div>
                ) : (
                  <CirclePlus
                    size={18}
                    className="text-gray-400 hover:text-white"
                  />
                )}
              </button>
            </div>
          </>
        ) : (
          <p className="text-sm text-gray-400">No song selected</p>
        )}
      </div>

      {/* Control buttons */}
      <div className="w-[40%] flex flex-col items-center justify-center">
        <div className="flex items-center gap-5 mb-2">
          <Shuffle
            onClick={toggleShuffle}
            size={16}
            className={`cursor-pointer ${
              isShuffle ? "text-green-500" : "text-gray-500 hover:text-white"
            }`}
          />
          <SkipBack
            onClick={previousSong}
            size={20}
            className="text-gray-400 hover:text-white cursor-pointer hover:scale-105 transition"
          />

          <button
            onClick={togglePlayPause}
            className="bg-white p-2  hover:scale-105 transition rounded-full"
          >
            {isPlaying ? (
              <Pause fill="black" size={18} strokeWidth={0} />
            ) : (
              <Play
                fill="black"
                size={18}
                strokeWidth={0}
                className="ml-[1px]"
              />
            )}
          </button>

          <SkipForward
            onClick={nextSong}
            size={20}
            className="text-gray-400 hover:text-white hover:scale-105 transition cursor-pointer"
          />
          <div onClick={toggleRepeat} className="relative cursor-pointer">
            <Repeat
              size={16}
              className={
                repeatMode === 0
                  ? "text-gray-500 hover:text-white"
                  : "text-green-500"
              }
            />

            {repeatMode === 2 && (
              <span className="absolute -bottom-1 -right-1 text-[8px] font-bold text-green-500">
                1
              </span>
            )}
          </div>
        </div>

        <div className="w-full flex items-center gap-3">
          <span className="text-xs text-gray-400">
            {formatTime(currentTime)}
          </span>

          <div
            ref={progressBarRef}
            onClick={handleSeek}
            onMouseEnter={() => setIsHoveringProgress(true)}
            onMouseLeave={() => setIsHoveringProgress(false)}
            className={`flex-1 rounded-full bg-zinc-600 cursor-pointer transition-all duration-150 ${
              isHoveringProgress ? "h-1.5" : "h-1"
            }`}
          >
            <div
              className={`relative rounded-full transition-all duration-150 ${
                isHoveringProgress || isDragging
                  ? "bg-[#1DB954] h-1.5"
                  : "bg-white h-1"
              }`}
              style={{
                width: `${progress}%`,
              }}
            >
              <div
                className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2
  w-3 h-3 bg-white rounded-full shadow-md
  transition-all duration-150
  ${isHoveringProgress ? "opacity-100 scale-100" : "opacity-0 scale-0"}`}
              />
            </div>
          </div>

          <span className="text-[11px] text-gray-400">
            {formatTime(duration)}
          </span>
        </div>
      </div>

      {/* Queue and volume */}
      <div className="w-[30%] flex items-center justify-end gap-4">
        <ListMusic
          size={18}
          onClick={() =>
            setActiveRightButton(activeRightButton === "queue" ? null : "queue")
          }
          className={`cursor-pointer ${
            activeRightButton === "queue"
              ? "text-green-500"
              : "text-gray-400 hover:text-white hover:scale-105 transition "
          }`}
        />

        <MonitorSpeaker
          size={18}
          onClick={() =>
            setActiveRightButton(
              activeRightButton === "device" ? null : "device",
            )
          }
          className={`cursor-pointer ${
            activeRightButton === "device"
              ? "text-green-500"
              : "text-gray-400 hover:text-white hover:scale-105 transition "
          }`}
        />
        <div onClick={toggleMute}>{renderVolumeIcon()}</div>

        <div
          ref={volumeBarRef}
          onClick={handleVolume}
          onMouseEnter={() => setIsHoveringVolume(true)}
          onMouseLeave={() => setIsHoveringVolume(false)}
          className={`w-24 rounded-full bg-zinc-700 cursor-pointer transition-all duration-150 ${
            isHoveringVolume ? "h-1.5" : "h-1"
          }`}
        >
          <div
            className={`relative rounded-full transition-all duration-150 ${
              isHoveringVolume ? "bg-[#1DB954] h-1.5" : "bg-white h-1"
            }`}
            style={{ width: `${volumePercentage}%` }}
          >
            <div
              className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2
      w-3 h-3 bg-white rounded-full shadow-md transition-all duration-150 ${
        isHoveringVolume ? "opacity-100 scale-100" : "opacity-0 scale-0"
      }`}
            />
          </div>
        </div>
      </div>
      <audio
        ref={audioRef}
        onTimeUpdate={() => {
          setCurrentTime(audioRef.current.currentTime);
        }}
        onLoadedMetadata={() => {
          setDuration(audioRef.current.duration);
        }}
        onEnded={handleSongEnd}
      />
    </div>
  );
}
