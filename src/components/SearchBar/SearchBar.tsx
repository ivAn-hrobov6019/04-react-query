import { useState } from "react";
import type { FormEvent } from "react";
import toast from "react-hot-toast";
import css from "./SearchBar.module.css";

interface SearchBarProps {
  onSubmit: (query: string) => void;
}

export default function SearchBar({ onSubmit }: SearchBarProps) {
  const [value, setValue] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = value.trim();

    if (trimmed === "") {
      toast.error("Please enter your search query.");
      return;
    }

    onSubmit(trimmed);
    setValue("");
  };

  return (
    <header className={css.header}>
      <a
        className={css.link}
        href="https://www.themoviedb.org/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Powered by TMDB
      </a>
      <form className={css.form} onSubmit={handleSubmit}>
        <input
          type="text"
          name="query"
          className={css.input}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Search movies..."
          autoComplete="off"
        />
        <button type="submit" className={css.button}>
          Search
        </button>
      </form>
    </header>
  );
}
