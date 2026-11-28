export function CustomHead({ title, children }) {
  return (
    <header className="m-(--padding) flex flex-wrap items-center gap-4">
      <span className="pl-10 text-(--text-color) font-extrabold tracking-widest uppercase text-2xl">
        {title}
      </span>
      <div className="md:ml-auto flex items-center">
        {children}
      </div>
    </header>
  );
}