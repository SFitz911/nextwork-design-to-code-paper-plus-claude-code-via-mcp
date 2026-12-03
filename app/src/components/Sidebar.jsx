import { navItems } from '../data.js';

export default function Sidebar({ logo = 'Logo' }) {
  return (
    <aside className="flex w-[232px] shrink-0 flex-col gap-1 border-r border-stone-200 bg-white px-4 py-6">
      <div className="px-3 pt-2 pb-6 text-base font-bold tracking-[-0.01em]">{logo}</div>
      {navItems.map((item) =>
        item.active ? (
          <a
            key={item.label}
            href="#"
            className="rounded-lg bg-indigo-50 px-3 py-2.5 text-sm font-medium text-indigo-800"
          >
            {item.label}
          </a>
        ) : (
          <a
            key={item.label}
            href="#"
            className="rounded-lg px-3 py-2.5 text-sm font-medium text-stone-600 hover:bg-stone-100"
          >
            {item.label}
          </a>
        ),
      )}
    </aside>
  );
}
