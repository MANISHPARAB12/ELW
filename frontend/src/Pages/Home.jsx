import { ArrowRight, BookOpen, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "../App.css";
import { Card } from "../Components/Card";
import { Filter } from "../Components/Bookfilter";

export const Home = () => {
  const navigate = useNavigate();
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="hero-eyebrow"><Sparkles size={14} /> Your next chapter starts here</span>
          <h1>Find a book.<br />Find a new world.</h1>
          <p>Explore a thoughtfully curated digital library. Discover new ideas, borrow your next read, and make every page count.</p>
          <button className="hero-btn" onClick={() => document.getElementById("catalogue")?.scrollIntoView({ behavior: "smooth" })}>
            <BookOpen size={18} /> Explore the collection <ArrowRight size={17} />
          </button>
        </div>
      </section>
      <section className="book-section" id="catalogue">
        <div className="book-heading">
          <div><h2>Explore the library</h2><p>A world of knowledge, one book at a time.</p></div>
        </div>
        <div className="book-wrapper">
          <aside className="filter-wrapper"><Filter /></aside>
          <div className="books-wrapper"><Card /></div>
        </div>
      </section>
    </>
  );
};
