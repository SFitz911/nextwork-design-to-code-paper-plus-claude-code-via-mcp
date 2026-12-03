export default function TrendChart({ title, legend, bars }) {
  return (
    <section className="flex h-[220px] shrink-0 flex-col gap-3 rounded-xl border border-stone-200 bg-white px-6 py-5">
      <div className="flex items-center justify-between">
        <h2 className="text-base leading-6 font-semibold">{title}</h2>
        <span className="text-xs leading-4 text-stone-500">{legend}</span>
      </div>
      <div className="flex min-h-0 flex-1 items-end gap-3 border-b border-stone-200">
        {bars.map((bar) => (
          <div
            key={bar.label}
            className="relative flex-1 rounded-t-[4px]"
            style={{ height: `${bar.height}px`, backgroundColor: bar.color }}
          >
            <div className="absolute inset-x-0 -top-[22px] text-center text-sm leading-[18px] font-semibold">
              {bar.value}
            </div>
            <div className="absolute inset-x-0 bottom-2 px-1.5 text-center text-[11px] leading-[14px]">
              {bar.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
