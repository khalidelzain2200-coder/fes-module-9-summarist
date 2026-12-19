import { Book } from "../types/book";

const BASE_URL = "https://us-central1-summaristt.cloudfunctions.net";

export async function getSelectedBook(): Promise<Book | null> {
  const res = await fetch(`${BASE_URL}/getBooks?status=selected`);
  if (!res.ok) throw new Error("Failed to fetch selected book");
  const data = await res.json();
  if (Array.isArray(data)) return data[0] ?? null;
  return data ?? null;
}

export async function getRecommendedBooks(): Promise<Book[]> {
  const res = await fetch(`${BASE_URL}/getBooks?status=recommended`);
  if (!res.ok) throw new Error("Failed to fetch recommended books");
  const data = await res.json();
  return Array.isArray(data) ? data : [];
}

export async function getSuggestedBooks(): Promise<Book[]> {
  const res = await fetch(`${BASE_URL}/getBooks?status=suggested`);
  if (!res.ok) throw new Error("Failed to fetch suggested books");
  const data = await res.json();
  return Array.isArray(data) ? data : [];
}

export async function getBookById(id: string): Promise<Book> {
  const res = await fetch(`${BASE_URL}/getBook?id=${encodeURIComponent(id)}`);
  if (!res.ok) throw new Error("Failed to fetch book details");
  return res.json();
}

export async function searchBooks(query: string): Promise<Book[]> {
  const res = await fetch(
    `${BASE_URL}/getBooksByAuthorOrTitle?search=${encodeURIComponent(query)}`
  );
  if (!res.ok) throw new Error("Failed to search books");
  const data = await res.json();
  return Array.isArray(data) ? data : [];
}

export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
