import toast from "react-hot-toast";
import css from "./SearchBar.module.css";

interface SearchBarProps {
  onSubmit: (query: string) => void;
}

export default function SearchBar({ onSubmit }: SearchBarProps) {
  const handleAction = (formData: FormData) => {
    const query = String(formData.get("query") ?? "").trim();

    if (query === "") {
      toast.error("Please enter your search query.");
      return;
    }

    onSubmit(query);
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
      <form className={css.form} action={handleAction}>
        <input
          type="text"
          name="query"
          className={css.input}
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
