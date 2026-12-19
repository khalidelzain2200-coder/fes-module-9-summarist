import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AiOutlineClockCircle, AiOutlineStar } from "react-icons/ai";
import { Book } from "../types/book";
import { formatTime } from "../services/api";

interface BookCardProps {
  book: Book;
}

export const BookCard: React.FC<BookCardProps> = ({ book }) => {
  const [duration, setDuration] = useState<number>(0);

  return (
    <Link to={`/book/${book.id}`} className="book__card">
      {book.subscriptionRequired && (
        <div className="book__pill">Premium</div>
      )}

      {book.audioLink && (
        <audio
          src={book.audioLink}
          preload="metadata"
          onLoadedMetadata={(e) =>
            setDuration(e.currentTarget.duration || 0)
          }
        />
      )}

      <figure className="book__image--wrapper">
        <img
          src={book.imageLink}
          alt={book.title}
          className="book__image"
          loading="lazy"
        />
      </figure>

      <div className="book__title">{book.title}</div>
      <div className="book__author">{book.author}</div>
      <div className="book__subtitle">{book.subTitle}</div>

      <div className="book__details--wrapper">
        <div className="book__details">
          <AiOutlineClockCircle className="book__details--icon" />
          <span>{formatTime(duration)}</span>
        </div>
        <div className="book__details">
          <AiOutlineStar className="book__details--icon" />
          <span>{book.averageRating}</span>
        </div>
      </div>
    </Link>
  );
};
