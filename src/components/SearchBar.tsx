import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  AiOutlineClockCircle,
  AiOutlineSearch,
} from "react-icons/ai";
import { IoClose } from "react-icons/io5";
import { RxHamburgerMenu } from "react-icons/rx";
import { Book } from "../types/book";
import { formatTime, searchBooks } from "../services/api";
import { Skeleton } from "./Skeleton";

interface SearchBarProps {
  onOpenSidebar: () => void;
}

const SearchResultRow: React.FC<{
  book: Book;
  onSelect: (id: string) => void;
}> = ({ book, onSelect }) => {
  const [duration, setDuration] = useState<number>(0);

  return (
    <button
      type="button"
      className="search__book--link"
      onClick={() => onSelect(book.id)}
    >
      {book.audioLink && (
        <audio
          src={book.audioLink}
          preload="metadata"
          onLoadedMetadata={(e) =>
            setDuration(e.currentTarget.duration || 0)
          }
        />
      )}
      <figure className="search__book--img-wrapper">
        <img src={book.imageLink} alt={book.title} className="search__book--img" />
      </figure>
      <div className="search__book--info">
        <div className="search__book--title">{book.title}</div>
        <div className="search__book--author">{book.author}</div>
        <div className="search__book--duration">
          <AiOutlineClockCircle size={14} />
          <span>{formatTime(duration)}</span>
        </div>
      </div>
    </button>
  );
};

export const SearchBar: React.FC<SearchBarProps> = ({ onOpenSidebar }) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setResults([]);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    const timer = setTimeout(async () => {
      try {
        const data = await searchBooks(trimmed);
        if (!cancelled) {
          setResults(data);
        }
      } catch {
        if (!cancelled) {
          setResults([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }, 300);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query]);

  const handleSelectBook = (id: string) => {
    setQuery("");
    setResults([]);
    navigate(`/book/${id}`);
  };

  return (
    <div className="search__background">
      <div className="search__wrapper">
        <div className="search__spacer" />
        <div className="search__content">
          <div className="search">
            <div className="search__input--wrapper">
              <input
                className="search__input"
                type="text"
                placeholder="Search for books"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search for books"
              />
              <button
                type="button"
                className="search__icon"
                onClick={() => {
                  if (query) {
                    setQuery("");
                    setResults([]);
                  }
                }}
                aria-label={query ? "Clear search" : "Search"}
              >
                {query ? <IoClose size={22} /> : <AiOutlineSearch size={22} />}
              </button>
            </div>
          </div>

          <button
            type="button"
            className="sidebar__toggle--btn"
            onClick={onOpenSidebar}
            aria-label="Open navigation menu"
          >
            <RxHamburgerMenu size={24} />
          </button>
        </div>

        {query.trim().length > 0 && (
          <div className="search__books--wrapper">
            {loading ? (
              Array.from({ length: 4 }).map((_, idx) => (
                <div key={idx} className="search__skeleton--row">
                  <Skeleton width={64} height={64} borderRadius={4} />
                  <div className="search__skeleton--text">
                    <Skeleton width="75%" height={16} />
                    <Skeleton width="45%" height={14} />
                    <Skeleton width="30%" height={12} />
                  </div>
                </div>
              ))
            ) : results.length > 0 ? (
              results.map((book) => (
                <SearchResultRow
                  key={book.id}
                  book={book}
                  onSelect={handleSelectBook}
                />
              ))
            ) : (
              <div className="search__no--results">No books found</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
