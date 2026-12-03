import Sidebar from './components/Sidebar.jsx';
import TopBar from './components/TopBar.jsx';
import StatCard from './components/StatCard.jsx';
import TrendChart from './components/TrendChart.jsx';
import DataTable from './components/DataTable.jsx';
import { dashboard, stats, chart, table, footer } from './data.js';

export default function App() {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-stone-100 font-sans text-stone-900">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar title={dashboard.title} date={dashboard.date} />
        <main className="flex flex-1 flex-col gap-4 overflow-hidden px-8 py-6">
          <div className="grid grid-cols-4 gap-6">
            {stats.map((s) => (
              <StatCard key={s.label} label={s.label} value={s.value} />
            ))}
          </div>
          <TrendChart title={chart.title} legend={chart.legend} bars={chart.bars} />
          <DataTable title={table.title} columns={table.columns} rows={table.rows} />
        </main>
        <footer className="shrink-0 px-8 pt-0 pb-3.5 text-[10px] leading-3.5 text-stone-500">
          {footer}
        </footer>
      </div>
    </div>
  );
}
