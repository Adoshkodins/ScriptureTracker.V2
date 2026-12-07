# Scripture Field Journal
*Read. Remember. Return.*

A personal Bible reading, study, and Scripture memorization journal.
Built with plain HTML, CSS, and JavaScript. Everything is saved in your
browser, so there's no account or internet connection needed.

## Screenshots

### Home
![example of home page](screenshots/Home.jpg)

### Study
![Study page with the roadmap, bookshelf, and reading plans](screenshots/RoadMap.jpg)

## Running it

Open the project folder in VS Code and start **Live Server**
(right-click `index.html` → **Open with Live Server**).

## The four pages

Use the bottom bar to switch pages. The banner at the top changes with each page.

### Home
- **Reading Progress** – Whole Bible, Old Testament, and New Testament
  read-throughs with progress bars. **View Old/New Testament** lists the books
  you've finished this time through. **More info** jumps to that Testament on
  the Stats page.
- **Quick Actions**
  - **Note Browser** – Write notes by book and chapter. Browse all notes and
    memorization passages in Bible order, with search and a type filter.
  - **Record Scripture** – Save passages to memorize and rate them 1–3 or mark
    them Complete. Sorted with 3s at the top.
  - **Review Verses** – Passages rated 3 and completed passages, with search.
- **Your Journey** – A bookcase holding every finished reading plan, study, and
  roadmap topic, in the order you finished them. Tap a book to see its dates,
  books, and reflections.
  - Plain books are reading plans. Books with a **leather band** near the top
    are studies. Books with **thin lines** at the top and bottom are roadmap topics.
  - Tap the **first plant** (top-left) to open **Your bookcase**, a list of
    everything on the shelves with **Edit** and **Delete**.

### Your Journey
![visual of QA and Journey](screenshots/QAJourney.jpg)
 
### Study
- **Pinned plans** at the top, then the **Roadmap** (topics to study, with a
  little car on a dotted road), the **Bookshelf** (books to read, drag to
  reorder), the **Study Calendar**, and **More plans**.
- **Reading plans** – Pick books with **+ Add a book** (or Entire Bible / Old
  Testament / New Testament). Check off chapters; a book is finished when all
  its chapters are read. The ✓ on a plan's card marks the next chapter read.
- **Studies** – A range like *Matthew 5:1 – 7:29*. Save your place by book,
  chapter, and verse, or jump with **Next chapter** and **Finished**.
- **Open a plan or study** to:
  - Change its **name** and **description** right on the page (they save as you type).
  - Tap **Edit** to add or remove books (plans) or change **Begin at / End at**
    (studies). Changes save right away; **Done** closes the panel.
  - Write **Reflections**, or **Delete** it (top-left).

### Memory
- Pick a passage from the strip at the top. Each one shows its accuracy ring.
- Three ways to practice: **Type it** (with optional first-letter hints),
  **Fill the blanks**, and **Put it in order**.
- **Long passages** (over 20 words) can be split into parts. Choose how with
  the small menu: **by sentences**, **by verses** (uses the verse numbers in
  your saved text), or **My own breaks** (tap the word where a part should start).
- Each part shows its own accuracy. A part averaging **90% or more** gets a ❀.

### Organizing Memory Game
![visual of study game](screenshots/MemoryOrder.jpg)

### Fill-In Memory Game
![visual of study game](screenshots/MemoryBlankp.jpg)


### Stats
- Tiles: chapters read, times through the Bible, reading plans and studies
  finished, verses memorized, and practice accuracy.
- **Most read** – your top 3 books.
- **Old Testament / New Testament** dropdowns – times each book has been read,
  as bars. Tap a number to fix a count or add reading you did before this journal.
 
 ### Stats Home
![visual of stats](screenshots/Stats.jpg)

## How reading progress is counted

- Reading plans track **chapters**. A book counts as read once **every**
  chapter in it is checked off.
- Finishing the same book in **two different plans** counts as reading it **twice**.
- Counts you change on the Stats page are saved **separately** as adjustments
  (like *Ruth: +2*), so your plans are never altered. Set a book back to its
  plan count and the adjustment disappears.
- A **Testament read-through** counts when **every** book in that Testament has
  been read that many times. Reading Genesis five times still only counts once
  until every other Old Testament book has caught up.
- A **Whole Bible read-through** counts when all 66 books have been read that
  many times.
- The **progress bar** shows how far you are into your *next* read-through.
  Extra reads carry over into the next round.
- Removing a book from a plan keeps its checked-off chapters saved, so adding
  it back brings your progress back.

## How memorization is counted

| Rating   | Meaning                            |
| -------- | ---------------------------------- |
| 1        | Basic knowing                      |
| 2        | Getting there                      |
| 3        | Almost memorized                   |
| Complete | Memorized (shown with a green ❀)   |

- Only **Complete** passages count toward **Scripture Memorized** and
  **Bible Memorized**.
- Each verse is counted **once**. Overlapping passages, duplicates, and the
  same verse in different translations don't inflate the total.
- **Bible Memorized** is the percentage of the Bible's 31,102 verses.
- **Practice accuracy** is the average of every practice score. Each practice
  is saved with its mode, which part was practiced, and how the passage was split.

## Code notes

### Files
- `index.html` – Every page lives in this one file. Each page is a `<section>`
  with `data-page="home"`, `"study"`, `"memory"`, or `"stats"`.
- `script.js` – All the behavior, grouped under comment headings like
  `/* STATS PAGE */`. Search for a heading to find a feature.
- `style.css` – All the looks, grouped under the same kind of headings.
  Colors used in many places are CSS variables in `:root`
  (like `--forest`, `--study-color`, `--memory-accent`).

### How pages switch
`navigateTo(page)` shows one page's section and hides the others (with the
`hidden` attribute), lights up its bottom-bar button, changes the banner,
and redraws that page (`renderReadingPlans`, `renderJourneyBookcase`,
`renderMemoryPage`, or `renderStatsPage`).

### Patterns used throughout
- **Save, then redraw.** Change the data, save it to localStorage, then call
  the page's render function so the screen matches the data.
- **`escapeHTML(text)`** wraps anything you typed before it goes into the page,
  so symbols like `<` show as text. Typing boxes are filled with `.value` for
  the same reason.
- **`steadyNumber(text)`** turns an id into a "random" number that never
  changes, so each book keeps the same color, size, and shelf every time.
- **`<details>` / `<summary>`** make the dropdowns that open and close on their own.

### Where your data is saved (localStorage keys)

| Key                          | What it holds                                   |
| ---------------------------- | ----------------------------------------------- |
| `scriptureReadingPlans`      | Reading plans **and** studies (`kind: "study"`) |
| `scriptureReadingLog`        | Reading log entries                             |
| `scriptureNotes`             | Notes from the Note Browser                     |
| `scriptureMemorizationLog`   | Passages, ratings, practice history, how each splits |
| `scriptureRoadmap`           | Roadmap topics                                  |
| `scriptureBookshelf`         | Books on your to-read bookshelf                 |
| `scriptureMonthNotes`        | Study Calendar notes                            |
| `scriptureBookAdjustments`   | Read counts you changed on the Stats page       |
| `scriptureJournalSettings`   | App settings                                    |

## Your data

- Your data stays on the device and browser you use.
- **Clearing your browser's website data will erase your journal.**
- Data saved while using Live Server belongs to that address
  (like `127.0.0.1:5500`). The same app opened from another address won't
  see it.