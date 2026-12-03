export default function StatCard({ label, value }) {
  return (
    <div className="flex flex-col gap-2 rounded-xl border border-stone-200 bg-white px-6 py-5">
      <div className="text-xs leading-4 font-medium tracking-[0.06em] text-stone-500 uppercase">
        {label}
      </div>
      <div className="text-[28px] leading-9 font-semibold tracking-[-0.02em]">{value}</div>
    </div>
  );
}
