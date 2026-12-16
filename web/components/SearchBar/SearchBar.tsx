export function SearchBar({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    // Results update while typing. The GET action still works before the page
    // has loaded its JavaScript.
    <form
      action="/"
      role="search"
      onSubmit={(event) => event.preventDefault()}
      className="flex w-full gap-2 md:w-[448px]"
    >
      <label htmlFor="movie-search" className="sr-only">
        Search for a movie
      </label>
      <input
        id="movie-search"
        type="search"
        name="q"
        autoComplete="off"
        maxLength={100}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search for a movie…"
        className="h-11 w-full min-w-0 rounded-md border border-border bg-surface px-3 text-base text-foreground placeholder:text-muted focus-visible:border-brand-400 md:h-10 md:text-sm"
      />
      <button
        type="submit"
        className="h-11 cursor-pointer rounded-md bg-brand-600 px-4 text-[15px] font-medium text-white hover:bg-brand-700 md:h-10 md:text-sm"
      >
        Search
      </button>
    </form>
  );
}
