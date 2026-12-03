// All dashboard content lives here. Edit this file to change numbers, labels, or sources.

export const dashboard = {
  title: 'AI Trends Dashboard',
  date: 'Thu, Dec 3, 2026',
};

export const navItems = [
  { label: 'Overview', active: true },
  { label: 'Trends' },
  { label: 'Models' },
  { label: 'Reports' },
];

export const stats = [
  { label: '2026 AI spend forecast', value: '$2.7T' },
  { label: 'Org AI adoption', value: '88%' },
  { label: 'US workers using AI', value: '52%' },
  { label: 'Corporate AI investment, 2025', value: '$581.7B' },
];

export const chart = {
  title: 'Adoption and growth rates (%)',
  legend: 'Latest 2025–2026 figures; sources in footer',
  // `height` is the bar height in px from the original design.
  bars: [
    { value: '88%', label: 'Org adoption', height: 97, color: '#818cf8' },
    { value: '53%', label: 'GenAI in 3 yrs', height: 58, color: '#a5b4fc' },
    { value: '52%', label: 'US workers', height: 57, color: '#a5b4fc' },
    { value: '49.5%', label: 'AI spend growth', height: 54, color: '#a5b4fc' },
    { value: '47%', label: 'US org AI tools', height: 52, color: '#a5b4fc' },
    { value: '28.3%', label: 'US population', height: 31, color: '#c7d2fe' },
  ],
};

export const table = {
  title: 'AI spending and investment',
  columns: ['Name', 'Metric', 'Value', 'Change'],
  rows: [
    ['Gartner worldwide AI spend (Sep 2026)', '2026 total forecast', '$2.7T', '+49.5%'],
    ['Gartner worldwide AI spend (May 2026)', '2026 total forecast', '$2.59T', '+47%'],
    ['Gartner worldwide AI spend', '2025 baseline', '$1.76T', '—'],
    ['Stanford AI Index: global corporate AI investment', '2025 investment', '$581.7B', '+130%'],
    ['Stanford AI Index: U.S. private AI investment', '2025 investment', '$285.9B', '23.1x China'],
    ['Stanford AI Index: software developers aged 22–25', 'Employment', '−20%', 'since 2024'],
  ],
};

export const footer =
  "Sources: Stanford HAI, AI Index 2026 (published Apr 2026): org AI adoption 88% (year not stated on page), GenAI reached 53% population adoption in 3 yrs, U.S. adoption 28.3%, global corporate AI investment $581.7B and +130% in 2025, U.S. private AI investment $285.9B in 2025 (23.1x China's $12.4B), software developers aged 22–25 down nearly 20% since 2024. Gallup Q2 2026 Workforce Study, fielded May 6–20, 2026 (n=22,573): 52% of U.S. workers use AI in their role. Gartner via Computerworld, Sep 2026: worldwide AI spending $2.7T in 2026, +49.5%. Gartner release, May 19, 2026: $2.59T in 2026 (+47%), $1.76T in 2025.";
