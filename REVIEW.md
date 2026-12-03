# Design review: AI Trends Dashboard

Canvas title: "AI Trends Dashboard"

## Critique

1. **Layout overflow (fixed).** `dash-root` was hard-coded to 1440px wide. In the 1280px preview, the 4th stat card, the chart legend, the table's Change column, the last bar, and the footer were all clipped.
   - **Fix:** changed `dash-root` width from `1440px` to `100%` and height from `900px` to `100%`.
   - **Elements changed:** `dash-root`

2. **Footer legibility (fixed).** The sources footer was 10px `#78716c` on `#f5f5f4`, about 4.3:1 contrast, below WCAG AA for small text.
   - **Fix:** raised the font size from 10px to 11px, line height from 14px to 16px, and the color from `#78716c` to `#57534e`.
   - **Elements changed:** `dash-footer`

3. **Table divider contrast (fixed).** Row dividers used `#f5f5f4` on white, which was nearly invisible. The header rule used `#e7e5e4`, so the table was inconsistent.
   - **Fix:** changed the row border-bottom from `#f5f5f4` to `#e7e5e4` to match the header rule.
   - **Elements changed:** `table-row-1`, `table-row-2`, `table-row-3`, `table-row-4`, `table-row-5`

4. **Placeholder branding (fixed).** The sidebar logo read "Logo", which looked unfinished.
   - **Fix:** replaced the placeholder text with "AI Trends". This is a placeholder name I chose; swap in the real brand if there is one.
   - **Elements changed:** `dash-logo`

5. **Inconsistent Change column (not changed).** Values mix percentages (+49.5%), a multiplier ("23.1x China"), a time reference ("since 2024"), and an em dash. The column can't be scanned as one metric. Fixing it needs a decision on the data model, so I left it alone.
   - **Elements affected:** `cell-2-4`, `cell-3-4`, `cell-4-4`, `cell-5-4`, `cell-6-4`, `cell-7-4`

6. **Mixed metrics on one bar chart (not changed).** The chart is titled "Adoption and growth rates (%)" but plots adoption shares, a spend growth rate, and a population share on one scale. These are different kinds of numbers, so the comparison is misleading. Splitting or relabeling the chart changes content, so I did not do it.
   - **Elements affected:** `dash-chart`, `chart-title`, `bar-1` to `bar-6`

7. **Stat label wrapping (not changed).** "Corporate AI investment, 2025" wraps to two lines, so its value sits lower than the other three cards. A fix needs a copy decision (shorten the label or give all labels a fixed height).
   - **Elements affected:** `stat-4-label`, `stat-4-value`

8. **Small bar labels (not changed).** Category labels are 11px dark text inside light indigo bars. Legibility is acceptable but tight. The clipped last bar is resolved by fix 1.
   - **Elements affected:** `bar-1-lbl` to `bar-6-lbl`

## Verification

- After the edits, `canvas_screenshot` shows all four stat cards, the full chart including the "US population" bar, the complete Change column, and the full footer within the frame.
- Fixes 1 to 4 are verified visually. Items 5 to 8 remain open.
