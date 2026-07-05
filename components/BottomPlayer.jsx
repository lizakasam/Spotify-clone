"use client";
import { useState, useRef } from "react";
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
  } = usePlayer();
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;
  const progressBarRef = useRef(null);
  const [isHoveringProgress, setIsHoveringProgress] = useState(false);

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

    const percentage = clickPosition / rect.width;

    const newTime = percentage * duration;

    audioRef.current.currentTime = newTime;

    setCurrentTime(newTime);
  }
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

            <div className="leading-tight">
              <p className="text-sm font-semibold">{currentSong.title}</p>
              <p className="text-xs text-gray-400">{currentSong.artist}</p>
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
            size={16}
            className="text-gray-400 hover:text-white cursor-pointer"
          />
          <SkipBack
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
            size={20}
            className="text-gray-400 hover:text-white hover:scale-105 transition cursor-pointer"
          />
          <Repeat
            size={16}
            className="text-gray-600 hover:text-white cursor-pointer"
          />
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
                isHoveringProgress ? "bg-[#1DB954] h-1.5" : "bg-white h-1"
              }`}
              style={{
                width: `${progress}%`,
              }}
            >
              {isHoveringProgress && (
                <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-3 h-3 bg-white rounded-full shadow-md"></div>
              )}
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
        <Volume2
          size={18}
          className="text-gray-400 hover:text-white hover:scale-105 transition cursor-pointer"
        />

        <div className="w-24 h-1 bg-zinc-700 rounded-full">
          <div className="w-12 h-1 bg-white rounded-full"></div>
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
      />
    </div>
  );
}
