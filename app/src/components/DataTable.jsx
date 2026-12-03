const rowGrid = 'grid grid-cols-[2fr_1fr_1fr_1fr]';

export default function DataTable({ title, columns, rows }) {
  return (
    <section className="flex flex-col rounded-xl border border-stone-200 bg-white px-6 py-5">
      <h2 className="pb-2 text-base leading-6 font-semibold">{title}</h2>
      <div className={`${rowGrid} border-b border-stone-200 py-2.5 text-xs leading-4 font-medium tracking-[0.06em] text-stone-500 uppercase`}>
        {columns.map((c) => (
          <div key={c}>{c}</div>
        ))}
      </div>
      {rows.map((row, i) => (
        <div
          key={i}
          className={`${rowGrid} py-2 text-sm leading-5 text-stone-900 ${i < rows.length - 1 ? 'border-b border-stone-100' : ''}`}
        >
          {row.map((cell, j) => (
            <div key={j}>{cell}</div>
          ))}
        </div>
      ))}
    </section>
  );
}
