import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  AiOutlineClockCircle,
  AiOutlineStar,
} from "react-icons/ai";
import { BsBook, BsBookmark, BsBookmarkFill, BsMic } from "react-icons/bs";
import { HiOutlineLightBulb } from "react-icons/hi";
import { Book } from "../types/book";
import { formatTime, getBookById } from "../services/api";
import { RootState } from "../redux/store";
import { openAuthModal } from "../redux/authSlice";
import { toggleSavedBook } from "../redux/librarySlice";
import { Skeleton } from "../components/Skeleton";

export const BookDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const user = useSelector((state: RootState) => state.auth.user);
  const savedBooks = useSelector(
    (state: RootState) => state.library.savedBooks
  );

  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [duration, setDuration] = useState<number>(0);

  useEffect(() => {
    if (!id) return;
    let active = true;
    setLoading(true);
    setDuration(0);

    getBookById(id)
      .then((data) => {
        if (active) setBook(data);
      })
      .catch((err) => {
        console.error("Failed to fetch book:", err);
        if (active) setBook(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  const isSaved = book ? savedBooks.some((b) => b.id === book.id) : false;

  const handleReadOrListen = () => {
    if (!book) return;
    if (!user) {
      dispatch(openAuthModal("login"));
      return;
    }
    if (book.subscriptionRequired && user.plan === "basic") {
      navigate("/choose-plan");
      return;
    }
    navigate(`/player/${book.id}`);
  };

  const handleToggleLibrary = () => {
    if (!book) return;
    if (!user) {
      dispatch(openAuthModal("login"));
      return;
    }
    dispatch(toggleSavedBook(book));
  };

  return (
    <div className="row">
      <div className="container">
        {loading ? (
          <div className="inner__wrapper">
            <div className="inner__book">
              <Skeleton width="70%" height={36} />
              <Skeleton width="35%" height={20} style={{ marginTop: 12 }} />
              <Skeleton width="85%" height={22} style={{ marginTop: 16 }} />
              <Skeleton width="100%" height={80} style={{ marginTop: 20 }} />
              <div style={{ display: "flex", gap: 16, marginTop: 24 }}>
                <Skeleton width={144} height={48} />
                <Skeleton width={144} height={48} />
              </div>
              <Skeleton width="100%" height={140} style={{ marginTop: 28 }} />
            </div>
            <div className="inner-book__img--wrapper">
              <Skeleton width={300} height={300} borderRadius={6} />
            </div>
          </div>
        ) : !book ? (
          <div className="empty__state">Book not found.</div>
        ) : (
          <div className="inner__wrapper">
            {book.audioLink && (
              <audio
                src={book.audioLink}
                preload="metadata"
                onLoadedMetadata={(e) =>
                  setDuration(e.currentTarget.duration || 0)
                }
              />
            )}

            <div className="inner__book">
              <div className="inner-book__title">
                {book.title}
                {book.subscriptionRequired ? " (Premium)" : ""}
              </div>
              <div className="inner-book__author">{book.author}</div>
              <div className="inner-book__sub--title">{book.subTitle}</div>

              <div className="inner-book__wrapper">
                <div className="inner-book__description--wrapper">
                  <div className="inner-book__description">
                    <AiOutlineStar className="inner-book__icon" />
                    <span>
                      {book.averageRating} ({book.totalRating} ratings)
                    </span>
                  </div>
                  <div className="inner-book__description">
                    <AiOutlineClockCircle className="inner-book__icon" />
                    <span>{formatTime(duration)}</span>
                  </div>
                  <div className="inner-book__description">
                    <BsMic className="inner-book__icon" />
                    <span>{book.type}</span>
                  </div>
                  <div className="inner-book__description">
                    <HiOutlineLightBulb className="inner-book__icon" />
                    <span>{book.keyIdeas} Key ideas</span>
                  </div>
                </div>
              </div>

              <div className="inner-book__read--btn-wrapper">
                <button
                  type="button"
                  className="inner-book__read--btn"
                  onClick={handleReadOrListen}
                >
                  <BsBook size={20} />
                  <span>Read</span>
                </button>
                <button
                  type="button"
                  className="inner-book__read--btn"
                  onClick={handleReadOrListen}
                >
                  <BsMic size={20} />
                  <span>Listen</span>
                </button>
              </div>

              <button
                type="button"
                className="inner-book__bookmark"
                onClick={handleToggleLibrary}
              >
                {isSaved ? (
                  <>
                    <BsBookmarkFill size={18} />
                    <span>Saved in My Library</span>
                  </>
                ) : (
                  <>
                    <BsBookmark size={18} />
                    <span>Add title to My Library</span>
                  </>
                )}
              </button>

              <div className="inner-book__secondary--title">
                What&apos;s it about?
              </div>

              {book.tags && book.tags.length > 0 && (
                <div className="inner-book__tags--wrapper">
                  {book.tags.map((tag) => (
                    <div key={tag} className="inner-book__tag">
                      {tag}
                    </div>
                  ))}
                </div>
              )}

              <div className="inner-book__book--description">
                {book.bookDescription}
              </div>

              <div className="inner-book__secondary--title">
                About the author
              </div>
              <div className="inner-book__author--description">
                {book.authorDescription}
              </div>
            </div>

            <div className="inner-book__img--wrapper">
              <figure className="book__image--wrapper-large">
                <img
                  src={book.imageLink}
                  alt={book.title}
                  className="book__image--large"
                />
              </figure>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
