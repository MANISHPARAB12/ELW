import axios from "axios";
import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_Book_URL;

export const Card = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;
    const loadBooks = async () => {
      try {
        setLoading(true);
        setError("");
        const { data } = await axios.get(`${API_URL}/books`);
        let filteredBooks = Array.isArray(data) ? data : [];
        const search = (searchParams.get("search") || "").trim().toLowerCase();
        const categories = searchParams.getAll("category");
        if (search) filteredBooks = filteredBooks.filter((book) =>
          [book.title, book.author, book.category].some((value) => value?.toLowerCase().includes(search))
        );
        if (categories.length) filteredBooks = filteredBooks.filter((book) => categories.includes(book.category));
        if (!cancelled) setBooks(filteredBooks);
      } catch (err) {
        if (!cancelled) setError("We couldn't load the catalogue. Please try again.");
        console.error("Error fetching books:", err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    loadBooks();
    return () => { cancelled = true; };
  }, [searchParams]);

  if (loading) return <div className="empty-books">Loading your library…</div>;
  if (error) return <div className="empty-books">{error}</div>;

  return (
    <div className="books-container">
      {books.length === 0 ? (
        <div className="empty-books">No books match your search. Try another title or category.</div>
      ) : books.map((book) => (
        <article className="card" key={book._id || book.id} onClick={() => navigate(`/book/${book._id || book.id}`)} onKeyDown={(event) => event.key === "Enter" && navigate(`/book/${book._id || book.id}`)} role="button" tabIndex={0}>
          <div className="book-cover-wrap">
            <img src={book.image} alt={book.title || "Book cover"} className="book-img" loading="lazy" />
          </div>
          <span className="book-category">{book.category || "General"}</span>
          <h3>{book.title}</h3>
          <p className="card-author">by {book.author || "Unknown author"}</p>
          <div className="card-footer">
            <span className="card-price">₹{book.price ?? 0}</span>
            <span className="card-view">View details ↗</span>
          </div>
        </article>
      ))}
    </div>
  );
};
