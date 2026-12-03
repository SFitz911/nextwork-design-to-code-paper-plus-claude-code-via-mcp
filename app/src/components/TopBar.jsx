export default function TopBar({ title, date }) {
  return (
    <header className="flex h-[72px] shrink-0 items-center justify-between border-b border-stone-200 bg-white px-8">
      <h1 className="text-xl leading-7 font-semibold tracking-[-0.01em]">{title}</h1>
      <div className="text-sm text-stone-500">{date}</div>
    </header>
  );
}
