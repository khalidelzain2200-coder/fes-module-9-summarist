import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaPlay } from "react-icons/fa";
import { Book } from "../types/book";
import {
  formatTime,
  getRecommendedBooks,
  getSelectedBook,
  getSuggestedBooks,
} from "../services/api";
import { BookCard } from "../components/BookCard";
import { Skeleton } from "../components/Skeleton";

export const ForYouPage: React.FC = () => {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [recommendedBooks, setRecommendedBooks] = useState<Book[]>([]);
  const [suggestedBooks, setSuggestedBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDuration, setSelectedDuration] = useState<number>(0);

  useEffect(() => {
    let active = true;
    async function loadData() {
      setLoading(true);
      try {
        const [selected, recommended, suggested] = await Promise.all([
          getSelectedBook(),
          getRecommendedBooks(),
          getSuggestedBooks(),
        ]);
        if (!active) return;
        setSelectedBook(selected);
        setRecommendedBooks(recommended);
        setSuggestedBooks(suggested);
      } catch (err) {
        console.error("Error loading For You books:", err);
      } finally {
        if (active) setLoading(false);
      }
    }
    loadData();
    return () => {
      active = false;
    };
  }, []);

  const formatSelectedDuration = (seconds: number) => {
    if (!Number.isFinite(seconds) || seconds <= 0) return "00:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins} mins ${secs} secs`;
  };

  return (
    <div className="row">
      <div className="container">
        <div className="for-you__wrapper">
          <div className="for-you__title">Selected just for you</div>

          {loading ? (
            <div className="selected__book--skeleton">
              <Skeleton width="100%" height={188} borderRadius={4} />
            </div>
          ) : (
            selectedBook && (
              <Link
                to={`/book/${selectedBook.id}`}
                className="selected__book"
              >
                {selectedBook.audioLink && (
                  <audio
                    src={selectedBook.audioLink}
                    preload="metadata"
                    onLoadedMetadata={(e) =>
                      setSelectedDuration(e.currentTarget.duration || 0)
                    }
                  />
                )}
                <div className="selected__book--sub-title">
                  {selectedBook.subTitle}
                </div>
                <div className="selected__book--line" />
                <div className="selected__book--content">
                  <figure className="selected__book--img-wrapper">
                    <img
                      src={selectedBook.imageLink}
                      alt={selectedBook.title}
                      className="selected__book--img"
                    />
                  </figure>
                  <div className="selected__book--text">
                    <div className="selected__book--title">
                      {selectedBook.title}
                    </div>
                    <div className="selected__book--author">
                      {selectedBook.author}
                    </div>
                    <div className="selected__book--duration-wrapper">
                      <div className="selected__book--icon">
                        <FaPlay size={14} />
                      </div>
                      <div className="selected__book--duration">
                        {selectedDuration > 0
                          ? formatSelectedDuration(selectedDuration)
                          : formatTime(0)}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            )
          )}

          <div className="for-you__section">
            <div className="for-you__title">Recommended For You</div>
            <div className="for-you__sub--title">
              We think you&rsquo;ll like these
            </div>

            <div className="for-you__recommended--books">
              {loading
                ? Array.from({ length: 5 }).map((_, idx) => (
                    <div key={idx} className="book__card--skeleton">
                      <Skeleton width={172} height={172} borderRadius={4} />
                      <Skeleton width="90%" height={18} />
                      <Skeleton width="60%" height={14} />
                      <Skeleton width="80%" height={14} />
                      <Skeleton width="50%" height={14} />
                    </div>
                  ))
                : recommendedBooks.map((book) => (
                    <BookCard key={book.id} book={book} />
                  ))}
            </div>
          </div>

          <div className="for-you__section">
            <div className="for-you__title">Suggested Books</div>
            <div className="for-you__sub--title">Browse those books</div>

            <div className="for-you__recommended--books">
              {loading
                ? Array.from({ length: 5 }).map((_, idx) => (
                    <div key={idx} className="book__card--skeleton">
                      <Skeleton width={172} height={172} borderRadius={4} />
                      <Skeleton width="90%" height={18} />
                      <Skeleton width="60%" height={14} />
                      <Skeleton width="80%" height={14} />
                      <Skeleton width="50%" height={14} />
                    </div>
                  ))
                : suggestedBooks.map((book) => (
                    <BookCard key={book.id} book={book} />
                  ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
