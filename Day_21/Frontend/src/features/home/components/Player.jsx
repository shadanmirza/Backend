import { useEffect, useRef, useState } from "react";
import { useSong } from "../hooks/useSong";
import "./Player.css";

const playbackRates = [0.5, 0.75, 1, 1.25, 1.5, 2];

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

function PlayerIcon({ children, className = "" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export default function Player() {
  const { song } = useSong();
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [volume, setVolume] = useState(0.8);
  const [playbackError, setPlaybackError] = useState("");

  useEffect(() => {
    if (audioRef.current) audioRef.current.pause();
  }, [song?.url]);

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio || !song?.url) return;

    if (audio.paused) {
      setPlaybackError("");
      try {
        await audio.play();
      } catch {
        setPlaybackError("Unable to play this track. Please try again.");
      }
    } else {
      audio.pause();
    }
  };

  const skip = (seconds) => {
    const audio = audioRef.current;
    if (!audio) return;

    const nextTime = Math.max(0, audio.currentTime + seconds);
    audio.currentTime =
      Number.isFinite(audio.duration) && audio.duration > 0
        ? Math.min(nextTime, audio.duration)
        : nextTime;
  };

  const handleSeek = (event) => {
    const nextTime = Number(event.target.value);
    setCurrentTime(nextTime);
    if (audioRef.current) audioRef.current.currentTime = nextTime;
  };

  const handleRateChange = (event) => {
    const nextRate = Number(event.target.value);
    setPlaybackRate(nextRate);
    if (audioRef.current) audioRef.current.playbackRate = nextRate;
  };

  const handleVolumeChange = (event) => {
    const nextVolume = Number(event.target.value);
    setVolume(nextVolume);
    if (audioRef.current) audioRef.current.volume = nextVolume;
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <section className="music-player" aria-label="Music player">
      <audio
        ref={audioRef}
        src={song?.url || undefined}
        onLoadStart={() => {
          setCurrentTime(0);
          setDuration(0);
          setPlaybackError("");
        }}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) =>
          setDuration(event.currentTarget.duration || 0)
        }
        onDurationChange={(event) =>
          setDuration(event.currentTarget.duration || 0)
        }
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onError={() =>
          setPlaybackError("This track could not be loaded. Please try again.")
        }
      />

      <div className="music-player__eyebrow">
        <span className="music-player__live-dot" />
        YOUR MOOD, YOUR MUSIC
      </div>

      <div className="music-player__track">
        <div className="music-player__artwork">
          {song?.posterUrl ? (
            <img src={song.posterUrl} alt="" />
          ) : (
            <PlayerIcon className="music-player__artwork-icon">
              <path d="M9 18V5l12-2v13" />
              <circle cx="6" cy="18" r="3" />
              <circle cx="18" cy="16" r="3" />
            </PlayerIcon>
          )}
          <span className="music-player__artwork-glow" />
        </div>

        <div className="music-player__metadata">
          <p className="music-player__label">NOW PLAYING</p>
          <h2 className="music-player__title">{song?.title || "Choose a song"}</h2>
          <p className="music-player__mood">
            {song?.mood ? `Picked for your ${song.mood} mood` : "Ready when you are"}
          </p>
        </div>
      </div>

      <div className="music-player__timeline">
        <input
          aria-label="Seek through track"
          className="music-player__progress"
          type="range"
          min="0"
          max={duration || 0}
          step="0.1"
          value={Math.min(currentTime, duration || 0)}
          onChange={handleSeek}
          style={{ "--progress": `${progress}%` }}
          disabled={!song?.url || !duration}
        />
        <div className="music-player__timestamps" aria-live="off">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      <div className="music-player__controls">
        <button
          type="button"
          className="music-player__skip"
          onClick={() => skip(-5)}
          disabled={!song?.url}
          aria-label="Back 5 seconds"
          title="Back 5 seconds"
        >
          <PlayerIcon className="music-player__skip-icon">
            <path d="M3 11a9 9 0 1 1 2.6 6.4" />
            <path d="M3 4v7h7" />
          </PlayerIcon>
          <span>5</span>
        </button>

        <button
          type="button"
          className="music-player__play"
          onClick={togglePlayback}
          disabled={!song?.url}
          aria-label={isPlaying ? "Pause" : "Play"}
          title={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? (
            <PlayerIcon className="music-player__play-icon">
              <path d="M9 5v14" />
              <path d="M15 5v14" />
            </PlayerIcon>
          ) : (
            <PlayerIcon className="music-player__play-icon">
              <path d="m8 5 12 7-12 7V5Z" fill="currentColor" stroke="none" />
            </PlayerIcon>
          )}
        </button>

        <button
          type="button"
          className="music-player__skip"
          onClick={() => skip(5)}
          disabled={!song?.url}
          aria-label="Forward 5 seconds"
          title="Forward 5 seconds"
        >
          <PlayerIcon className="music-player__skip-icon">
            <path d="M21 11a9 9 0 1 0-2.6 6.4" />
            <path d="M21 4v7h-7" />
          </PlayerIcon>
          <span>5</span>
        </button>

        <label className="music-player__speed">
          <span>Speed</span>
          <select
            aria-label="Playback speed"
            value={playbackRate}
            onChange={handleRateChange}
          >
            {playbackRates.map((rate) => (
              <option key={rate} value={rate}>
                {rate}x
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="music-player__volume">
        <PlayerIcon className="music-player__volume-icon">
          <path d="M11 5 6 9H3v6h3l5 4V5Z" />
          {volume > 0 && <path d="M15.5 8.5a5 5 0 0 1 0 7" />}
          {volume > 0.5 && <path d="M19 5a10 10 0 0 1 0 14" />}
        </PlayerIcon>
        <input
          aria-label="Volume"
          className="music-player__volume-slider"
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={handleVolumeChange}
          style={{ "--volume": `${volume * 100}%` }}
        />
        <span className="music-player__volume-value">
          {Math.round(volume * 100)}%
        </span>
      </div>

      {playbackError && (
        <p className="music-player__error" role="alert">
          {playbackError}
        </p>
      )}
    </section>
  );
}
