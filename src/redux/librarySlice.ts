import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Book } from "../types/book";

interface LibraryState {
  savedBooks: Book[];
  finishedBooks: Book[];
}

const SAVED_KEY = "summarist_saved_books";
const FINISHED_KEY = "summarist_finished_books";

function loadBooks(key: string): Book[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveBooks(key: string, books: Book[]) {
  try {
    localStorage.setItem(key, JSON.stringify(books));
  } catch {
    // ignore storage errors
  }
}

const initialState: LibraryState = {
  savedBooks: loadBooks(SAVED_KEY),
  finishedBooks: loadBooks(FINISHED_KEY),
};

const librarySlice = createSlice({
  name: "library",
  initialState,
  reducers: {
    toggleSavedBook(state, action: PayloadAction<Book>) {
      const exists = state.savedBooks.some((b) => b.id === action.payload.id);
      if (exists) {
        state.savedBooks = state.savedBooks.filter(
          (b) => b.id !== action.payload.id
        );
      } else {
        state.savedBooks.push(action.payload);
      }
      saveBooks(SAVED_KEY, state.savedBooks);
    },
    addFinishedBook(state, action: PayloadAction<Book>) {
      const exists = state.finishedBooks.some(
        (b) => b.id === action.payload.id
      );
      if (!exists) {
        state.finishedBooks.push(action.payload);
        saveBooks(FINISHED_KEY, state.finishedBooks);
      }
    },
  },
});

export const { toggleSavedBook, addFinishedBook } = librarySlice.actions;
export default librarySlice.reducer;
