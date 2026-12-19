import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaPause, FaPlay } from "react-icons/fa";
import { MdForward10, MdReplay10 } from "react-icons/md";
import { Book } from "../types/book";
import { formatTime, getBookById } from "../services/api";
import { RootState } from "../redux/store";
import { addFinishedBook } from "../redux/librarySlice";
import { FontSizeOption } from "../redux/playerSlice";
import { Skeleton } from "../components/Skeleton";

const FONT_SIZE_MAP: Record<FontSizeOption, string> = {
  small: "16px",
  medium: "18px",
  large: "22px",
  xlarge: "26px",
};

export const PlayerPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch();
  const fontSize = useSelector((state: RootState) => state.player.fontSize);

  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!id) return;
    let active = true;
    setLoading(true);
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);

    getBookById(id)
      .then((data) => {
        if (active) setBook(data);
      })
      .catch((err) => {
        console.error("Failed to fetch player book:", err);
        if (active) setBook(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const skipTime = (delta: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const next = Math.max(
      0,
      Math.min(audio.duration || duration || 0, audio.currentTime + delta)
    );
    audio.currentTime = next;
    setCurrentTime(next);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = val;
    }
    setCurrentTime(val);
  };

  const handleEnded = () => {
    setIsPlaying(false);
    if (book) {
      dispatch(addFinishedBook(book));
    }
  };

  const progressPct = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="summary">
      <div className="audio__book--summary">
        {loading ? (
          <div>
            <Skeleton width="65%" height={32} />
            <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 14 }}>
              <Skeleton width="100%" height={18} />
              <Skeleton width="95%" height={18} />
              <Skeleton width="98%" height={18} />
              <Skeleton width="88%" height={18} />
              <Skeleton width="100%" height={18} />
              <Skeleton width="92%" height={18} />
            </div>
          </div>
        ) : !book ? (
          <div className="empty__state">Book not found.</div>
        ) : (
          <>
            <div className="audio__book--summary-title">{book.title}</div>
            <div
              className="audio__book--summary-text"
              style={{ fontSize: FONT_SIZE_MAP[fontSize] }}
            >
              {book.summary}
            </div>
          </>
        )}
      </div>

      <div className="audio__wrapper">
        {book?.audioLink && (
          <audio
            ref={audioRef}
            src={book.audioLink}
            preload="metadata"
            onLoadedMetadata={(e) =>
              setDuration(e.currentTarget.duration || 0)
            }
            onTimeUpdate={(e) =>
              setCurrentTime(e.currentTarget.currentTime || 0)
            }
            onEnded={handleEnded}
          />
        )}

        <div className="audio__track--wrapper">
          {book ? (
            <>
              <figure className="audio__track--image-mask">
                <img
                  src={book.imageLink}
                  alt={book.title}
                  className="audio__track--image"
                />
              </figure>
              <div className="audio__track--details-wrapper">
                <div className="audio__track--title">{book.title}</div>
                <div className="audio__track--author">{book.author}</div>
              </div>
            </>
          ) : (
            <div className="audio__track--details-wrapper">
              <Skeleton width={120} height={14} />
            </div>
          )}
        </div>

        <div className="audio__controls--wrapper">
          <div className="audio__controls">
            <button
              type="button"
              className="audio__controls--btn"
              onClick={() => skipTime(-10)}
              aria-label="Rewind 10 seconds"
            >
              <MdReplay10 size={28} />
            </button>
            <button
              type="button"
              className="audio__controls--btn audio__controls--btn-play"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause audio" : "Play audio"}
            >
              {isPlaying ? <FaPause size={18} /> : <FaPlay size={18} />}
            </button>
            <button
              type="button"
              className="audio__controls--btn"
              onClick={() => skipTime(10)}
              aria-label="Forward 10 seconds"
            >
              <MdForward10 size={28} />
            </button>
          </div>
        </div>

        <div className="audio__progress--wrapper">
          <div className="audio__time">{formatTime(currentTime)}</div>
          <input
            type="range"
            className="audio__progress--bar"
            min={0}
            max={duration || 0}
            step={0.5}
            value={currentTime}
            onChange={handleSeek}
            aria-label="Audio progress"
            style={{
              background: `linear-gradient(to right, #2bd97c ${progressPct}%, #6d787d ${progressPct}%)`,
            }}
          />
          <div className="audio__time">{formatTime(duration)}</div>
        </div>
      </div>
    </div>
  );
};
