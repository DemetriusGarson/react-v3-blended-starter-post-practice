import css from "./SearchBox.module.css";

interface SearchBoxProps {
  onSearch: (searchText: string) => void;
}

export default function SearchBox({ onSearch }: SearchBoxProps) {
  return (
    <input
      onChange={(event) => {
        // console.log(event.target.value);
        onSearch(event.target.value);
      }}
      className={css.input}
      type="text"
      placeholder="Search posts"
    />
  );
}
