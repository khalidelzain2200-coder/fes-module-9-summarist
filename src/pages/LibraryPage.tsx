import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";
import { BookCard } from "../components/BookCard";

export const LibraryPage: React.FC = () => {
  const { savedBooks, finishedBooks } = useSelector(
    (state: RootState) => state.library
  );

  return (
    <div className="row">
      <div className="container">
        <div className="for-you__section">
          <div className="for-you__title">Saved Books</div>
          <div className="for-you__sub--title">
            {savedBooks.length} {savedBooks.length === 1 ? "item" : "items"}
          </div>

          {savedBooks.length > 0 ? (
            <div className="for-you__recommended--books">
              {savedBooks.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          ) : (
            <div className="library__empty--box">
              <div className="library__empty--title">
                Save your favorite books!
              </div>
              <div className="library__empty--sub">
                When you save a book, it will appear here.
              </div>
            </div>
          )}
        </div>

        <div className="for-you__section">
          <div className="for-you__title">Finished</div>
          <div className="for-you__sub--title">
            {finishedBooks.length}{" "}
            {finishedBooks.length === 1 ? "item" : "items"}
          </div>

          {finishedBooks.length > 0 ? (
            <div className="for-you__recommended--books">
              {finishedBooks.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          ) : (
            <div className="library__empty--box">
              <div className="library__empty--title">Done and dusted!</div>
              <div className="library__empty--sub">
                When you finish a book, you can find it here later.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
