# Interactive Bible Timeline

A single-page, no-build timeline of the people, events and books of the Bible, from Adam to the
apostles, set beside the world history happening around them.

Open `index.html` in a browser. There is nothing to install.

## What it shows

- **347 people** with lifespans, reigns, family links, name meanings, tribes, places and key verses
- **111 events**, biblical and world-history
- **All 66 books**, placed by the period they cover or when they were written
- Twelve era chapters, each with a lifespan chart (one row per person) and a card view
- A detail panel for every entry: family, contemporaries, events in their lifetime, sources,
  and a note on how the dates were worked out
- Search, filters by role, era and testament, light and dark themes, deep links (`#person/david`)

## Dates

The chronology is the academic mainstream: a 13th-century Exodus, Thiele's dates for the kings,
Jerusalem falling in 586 BC and the crucifixion in AD 30. Genesis 5 and 11 lifespans are shown as
the Masoretic Text gives them.

Every person carries a `dateCertainty`:

| Value | Meaning |
|---|---|
| `firm` | fixed to within a few years by outside evidence |
| `approximate` | mainstream estimate; the era is secure, exact years are debated |
| `estimated` | best guess - the text gives no dates or ages |
| `textual` | the Bible's own figures (for example Genesis 5) |
| `legendary` | not datable; placement is conventional |

Individual best-guess years are flagged with `birthEst` / `deathEst` and shown with a `?` and a
faded bar end. The reasoning is in each person's `dateNote`.

## Files

| File | Contents |
|---|---|
| `data.js` | core people, events and books |
| `data-more.js` | additional people and events |
| `data-details.js` | name meanings, tribes, places, key verses, dating notes, corrections |
| `timeline.js` | rendering and interaction |
| `style.css` | styles |
