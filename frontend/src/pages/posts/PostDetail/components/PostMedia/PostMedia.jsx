import { useState, useRef } from "react";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
} from "lucide-react";

export default function PostMedia({
  mediaUrl,
  mediaType,
}) {
  const videoRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] =useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const togglePlay = () => {
    if (!videoRef.current) return;

    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;

    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;

    const current = videoRef.current.currentTime;
    const total = videoRef.current.duration;

    setCurrentTime(current);

    if (total) {
      setProgress((current / total) * 100);
    }
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;

    setDuration(videoRef.current.duration);
  };

  const handleProgressChange = (e) => {
    if (!videoRef.current) return;

    const value = Number(e.target.value);

    videoRef.current.currentTime =
      (value / 100) * duration;

    setProgress(value);
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${
      seconds < 10 ? "0" : ""
    }${seconds}`;
  };

  if (mediaType === "image") {
    return (
      <div
        className="d-flex justify-content-center align-items-center bg-light rounded overflow-hidden"
        style={{
          height: "500px",
        }}
      >
        <img
          src={mediaUrl}
          alt="Post"
          style={{
            maxWidth: "100%",
            maxHeight: "100%",
            objectFit: "contain",
          }}
        />
      </div>
    );
  }

  return (
    <div
      className="position-relative d-flex justify-content-center align-items-center bg-light rounded overflow-hidden"
      style={{
        height: "500px",
      }}
    >
      <video
        ref={videoRef}
        src={mediaUrl}
        onClick={togglePlay}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        style={{
          maxWidth: "100%",
          maxHeight: "100%",
          objectFit: "contain",
          cursor: "pointer",
        }}
      />

      <div
        className="position-absolute bottom-0 start-0 w-100 p-2"
        style={{
          background:
            "linear-gradient(transparent, rgba(0,0,0,.75))",
        }}
      >
        <input
          type="range"
          min="0"
          max="100"
          value={progress}
          onChange={handleProgressChange}
          className="form-range shadow-none mb-3"
        />

        <div className="d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center gap-3 text-white">
            <button
              type="button"
              onClick={togglePlay}
              className="btn btn-link p-0 text-white border-0 shadow-none"
            >
              {isPlaying ? (
                <Pause
                  size={20}
                  fill="currentColor"
                />
              ) : (
                <Play
                  size={20}
                  fill="currentColor"
                />
              )}
            </button>

            <small>
              {formatTime(currentTime)} /{" "}
              {formatTime(duration)}
            </small>
          </div>

          <button
            type="button"
            onClick={toggleMute}
            className="btn btn-link p-0 text-white border-0 shadow-none"
          >
            {isMuted ? (
              <VolumeX size={20} />
            ) : (
              <Volume2 size={20} />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
