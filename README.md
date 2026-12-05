# Scripture Field Journal
*Read. Remember. Return.*

A personal Bible reading, note-taking, and Scripture memorization tracker.
Built with plain HTML, CSS, and JavaScript. Everything is saved in your
browser, so there's no account or internet connection needed.

## Running it

Open the project folder in VS Code and start **Live Server**
(right-click `index.html` → **Open with Live Server**).

## Features

- **Reading Plans** – Create a plan (whole Bible, Old Testament, New Testament,
  or chosen books), check off books as you finish them, and write reflections.
- **Note Browser** – Write reading notes by book and chapter. Browse all notes
  and memorization passages in Bible order, filtered by type.
- **Record Scripture** – Save passages you want to memorize and rate how well
  you know each one.
- **Review Verses** – Practice passages you've nearly memorized or completed.
- **Dashboard** – Read-throughs, Testament progress, and memorization totals.

## How reading progress is counted

- Progress is tracked by **book**. Checking off a book in a reading plan counts
  as reading it once.
- Checking off the same book in **two different plans** counts as reading it
  **twice**.
- A **Testament read-through** counts when **every** book in that Testament has
  been read that many times. Reading Genesis five times still only counts once
  toward a read-through until every other Old Testament book has caught up.
- A **Whole Bible read-through** counts when all 66 books have been read that
  many times.
- The **progress bar** shows how far you are into your *next* read-through.
  When you finish a Testament, its count goes up by 1 and the bar resets.
- **Extra reads carry over.** If you've already reread some books before
  finishing a round, they count toward the next round right away.
- **Unchecking** a book removes it from the totals.

## How memorization is counted

Each memorized passage has a rating:

| Rating   | Meaning                            |
| -------- | ---------------------------------- |
| 1        | Basic knowing                      |
| 2        | Getting there                      |
| 3        | Almost memorized                   |
| Complete | Memorized (shown with a green ❀)   |

- **Record Scripture** lists passages still being memorized, with 3s at the top.
- **Review Verses** lists passages rated 3, then completed passages.
- Only **Complete** passages count toward **Scripture Memorized** and
  **Bible Memorized**.
- Each verse is counted **once**, no matter how many times it appears.
  Overlapping passages, duplicates, and the same verse in different
  translations don't inflate the total.
- **Bible Memorized** is the percentage of the Bible's 31,102 verses.

## Your data

Everything is stored in your browser's **localStorage**:

- Your data stays on the device and browser you use.
- **Clearing your browser's website data will erase your journal.**
- Data saved while using Live Server belongs to that address
  (like `127.0.0.1:5500`). The same app opened from another address won't
  see it.