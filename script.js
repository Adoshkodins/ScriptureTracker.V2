
/* ==========================================
   SCRIPTURE FIELD JOURNAL
   Bible Book Database
========================================== */

const bibleBooks = [

  // OLD TESTAMENT

  { name: "Genesis", testament: "OT", chapters: 50 },
  { name: "Exodus", testament: "OT", chapters: 40 },
  { name: "Leviticus", testament: "OT", chapters: 27 },
  { name: "Numbers", testament: "OT", chapters: 36 },
  { name: "Deuteronomy", testament: "OT", chapters: 34 },
  { name: "Joshua", testament: "OT", chapters: 24 },
  { name: "Judges", testament: "OT", chapters: 21 },
  { name: "Ruth", testament: "OT", chapters: 4 },
  { name: "1 Samuel", testament: "OT", chapters: 31 },
  { name: "2 Samuel", testament: "OT", chapters: 24 },
  { name: "1 Kings", testament: "OT", chapters: 22 },
  { name: "2 Kings", testament: "OT", chapters: 25 },
  { name: "1 Chronicles", testament: "OT", chapters: 29 },
  { name: "2 Chronicles", testament: "OT", chapters: 36 },
  { name: "Ezra", testament: "OT", chapters: 10 },
  { name: "Nehemiah", testament: "OT", chapters: 13 },
  { name: "Esther", testament: "OT", chapters: 10 },
  { name: "Job", testament: "OT", chapters: 42 },
  { name: "Psalms", testament: "OT", chapters: 150 },
  { name: "Proverbs", testament: "OT", chapters: 31 },
  { name: "Ecclesiastes", testament: "OT", chapters: 12 },
  { name: "Song of Solomon", testament: "OT", chapters: 8 },
  { name: "Isaiah", testament: "OT", chapters: 66 },
  { name: "Jeremiah", testament: "OT", chapters: 52 },
  { name: "Lamentations", testament: "OT", chapters: 5 },
  { name: "Ezekiel", testament: "OT", chapters: 48 },
  { name: "Daniel", testament: "OT", chapters: 12 },
  { name: "Hosea", testament: "OT", chapters: 14 },
  { name: "Joel", testament: "OT", chapters: 3 },
  { name: "Amos", testament: "OT", chapters: 9 },
  { name: "Obadiah", testament: "OT", chapters: 1 },
  { name: "Jonah", testament: "OT", chapters: 4 },
  { name: "Micah", testament: "OT", chapters: 7 },
  { name: "Nahum", testament: "OT", chapters: 3 },
  { name: "Habakkuk", testament: "OT", chapters: 3 },
  { name: "Zephaniah", testament: "OT", chapters: 3 },
  { name: "Haggai", testament: "OT", chapters: 2 },
  { name: "Zechariah", testament: "OT", chapters: 14 },
  { name: "Malachi", testament: "OT", chapters: 4 },

  // NEW TESTAMENT

  { name: "Matthew", testament: "NT", chapters: 28 },
  { name: "Mark", testament: "NT", chapters: 16 },
  { name: "Luke", testament: "NT", chapters: 24 },
  { name: "John", testament: "NT", chapters: 21 },
  { name: "Acts", testament: "NT", chapters: 28 },
  { name: "Romans", testament: "NT", chapters: 16 },
  { name: "1 Corinthians", testament: "NT", chapters: 16 },
  { name: "2 Corinthians", testament: "NT", chapters: 13 },
  { name: "Galatians", testament: "NT", chapters: 6 },
  { name: "Ephesians", testament: "NT", chapters: 6 },
  { name: "Philippians", testament: "NT", chapters: 4 },
  { name: "Colossians", testament: "NT", chapters: 4 },
  { name: "1 Thessalonians", testament: "NT", chapters: 5 },
  { name: "2 Thessalonians", testament: "NT", chapters: 3 },
  { name: "1 Timothy", testament: "NT", chapters: 6 },
  { name: "2 Timothy", testament: "NT", chapters: 4 },
  { name: "Titus", testament: "NT", chapters: 3 },
  { name: "Philemon", testament: "NT", chapters: 1 },
  { name: "Hebrews", testament: "NT", chapters: 13 },
  { name: "James", testament: "NT", chapters: 5 },
  { name: "1 Peter", testament: "NT", chapters: 5 },
  { name: "2 Peter", testament: "NT", chapters: 3 },
  { name: "1 John", testament: "NT", chapters: 5 },
  { name: "2 John", testament: "NT", chapters: 1 },
  { name: "3 John", testament: "NT", chapters: 1 },
  { name: "Jude", testament: "NT", chapters: 1 },
  { name: "Revelation", testament: "NT", chapters: 22 }

];
/* ==========================================
   MEMORIZATION BOOK SELECTION
========================================== */

function populateMemorizationBooks() {
  const bookSelect = document.getElementById("memorizationBook");

  if (!bookSelect) return;

  bookSelect.innerHTML = '<option value="">Choose a book</option>';

  bibleBooks.forEach(book => {
    const option = document.createElement("option");

    option.value = book.name;
    option.textContent = book.name;

    bookSelect.appendChild(option);
  });
}
function populateMemorizationChapters() {
  const bookSelect = document.getElementById("memorizationBook");
  const chapterSelect = document.getElementById("memorizationChapter");

  if (!bookSelect || !chapterSelect) return;

  const selectedBook = bibleBooks.find(
    book => book.name === bookSelect.value
  );

  chapterSelect.innerHTML = '<option value="">Ch.</option>';

  if (!selectedBook) return;

  for (let chapter = 1; chapter <= selectedBook.chapters; chapter++) {
    const option = document.createElement("option");

    option.value = chapter;
    option.textContent = chapter;

    chapterSelect.appendChild(option);
  }
}

document
  .getElementById("memorizationBook")
  ?.addEventListener("change", populateMemorizationChapters);
populateMemorizationBooks();

/* ==========================================
   DATA STORAGE
========================================== */

// Load saved data from the browser
function loadData(key, fallback = []) {
  const saved = localStorage.getItem(key);

  if (!saved) {
    return fallback;
  }

  try {
    return JSON.parse(saved);
  } catch (error) {
    console.error("Could not load saved data:", error);
    return fallback;
  }
}

// Save data to the browser
function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

// Reading records
let readingLog = loadData("scriptureReadingLog", []);

// Memorization records
let memorizationLog = loadData("scriptureMemorizationLog", []);

// Reading goals and settings
let journalSettings = loadData("scriptureJournalSettings", {});

// Reading plans
let readingPlans = loadData("scriptureReadingPlans", []);

// Note Browser
let scriptureNotes = loadData("scriptureNotes", []);

// Save all current data
function saveJournalData() {
  saveData("scriptureReadingLog", readingLog);
  saveData("scriptureMemorizationLog", memorizationLog);
  saveData("scriptureJournalSettings", journalSettings);
  saveData("scriptureReadingPlans", readingPlans);
  saveData("scriptureNotes", scriptureNotes);
}


/* ==========================================
   NAVIGATION
========================================== */


function navigateTo(section) {
  console.log("Navigation requested:", section);
}

let activeQuickAction = null;

function openQuickAction(action) {
  const workspace = document.getElementById("quickActionWorkspace");
  const noteBrowser = document.querySelector(".note-browser");
  const memorizationWorkspace = document.getElementById("memorizationWorkspace");
  const reviewWorkspace = document.getElementById("reviewWorkspace");

  if (!workspace || !noteBrowser || !memorizationWorkspace || !reviewWorkspace) return;

  // Clicking the currently open action closes the workspace.
  if (activeQuickAction === action) {
    workspace.hidden = true;
    noteBrowser.hidden = true;
    memorizationWorkspace.hidden = true;
    reviewWorkspace.hidden = true;
    activeQuickAction = null;
    return;
  }

  // Show only the workspace that was selected.
  noteBrowser.hidden = action !== "notes";
  memorizationWorkspace.hidden = action !== "memorization";
  reviewWorkspace.hidden = action !== "review";

  // Build the review list fresh each time it opens.
  if (action === "review") {
    renderReviewVerses();
  }

  workspace.hidden = false;
  activeQuickAction = action;
}

/* ==========================================
   READING PLAN CREATION
========================================== */

function createReadingPlan(name, description, selectedBooks, startDate) {
  const newPlan = {
    id: crypto.randomUUID(),
    name: name.trim(),
    description: description.trim(),
    startDate: startDate,
    selectedBooks: selectedBooks,
    completedBooks: [],
    completionDate: null,
    reflections: "",
    status: "active"
  };

  readingPlans.push(newPlan);

  saveJournalData();

  console.log("Reading plan created:", newPlan);

  return newPlan;
}

/* ==========================================
   DISPLAY READING PLANS
========================================== */

function renderReadingPlans() {
  const plansList = document.getElementById("readingPlansList");
  const completedList = document.getElementById("completedReadingPlansList");

  if (!plansList || !completedList) return;

  const activePlans = readingPlans.filter(plan => plan.status !== "completed");
  const completedPlans = readingPlans.filter(plan => plan.status === "completed");

  function createPlanCard(plan) {
    const totalBooks = plan.selectedBooks.length;
    const completedBooks = plan.completedBooks.length;

    return `
      <article class="journey-placeholder">
        <p class="placeholder-title">${plan.name}</p>
        <p class="placeholder-description">
          ${plan.description || "Personal reading plan"}
        </p>
        <p class="plan-book-count">
          ${completedBooks} / ${totalBooks} books completed
        </p>
        <button
          type="button"
          class="section-button"
          onclick="openReadingPlan('${plan.id}')"
        >
          Open Plan
        </button>
      </article>
    `;
  }

  plansList.innerHTML = activePlans.length
    ? activePlans.map(createPlanCard).join("")
    : `
      <div class="journey-placeholder">
        <p class="placeholder-title">No active reading plans</p>
        <p class="placeholder-description">
          Create a reading plan to begin your next study.
        </p>
      </div>
    `;

  completedList.innerHTML = completedPlans.length
    ? completedPlans.map(createPlanCard).join("")
    : `
      <p class="placeholder-description">
        Your completed plans will appear here.
      </p>
    `;
}

/* ==========================================
   BOOK COMPLETION TRACKING
========================================== */

function toggleCompletedBook(planId, bookName) {
  const plan = readingPlans.find(item => item.id === planId);

  if (!plan) return;

  if (plan.completedBooks.includes(bookName)) {
    plan.completedBooks = plan.completedBooks.filter(
      name => name !== bookName
    );
  } else {
    plan.completedBooks.push(bookName);
  }

  const allBooksCompleted =
    plan.completedBooks.length === plan.selectedBooks.length;

  if (allBooksCompleted) {
    plan.completionDate = new Date().toLocaleDateString("en-CA");
    plan.status = "completed";
  } else {
    plan.completionDate = null;
    plan.status = "active";
  }

  saveJournalData();
  openReadingPlan(planId);
  updateReadingStats();
}
/* ==========================================
   OPEN A READING PLAN
========================================== */

function openReadingPlan(planId) {
  const plan = readingPlans.find(item => item.id === planId);

  if (!plan) return;

  const plansList = document.getElementById("readingPlansList");

  plansList.innerHTML = `
    <div class="journey-card">

      <button
        type="button"
        class="section-button"
        onclick="renderReadingPlans()"
      >
        Back to Reading Plans
      </button>

      <div class="journey-intro">
        <h3>${plan.name}</h3>
       <p>${plan.description || "Personal reading plan"}</p>
        <p>Started: ${plan.startDate}</p>
       <p>Status: ${plan.status === "completed" ? "Completed" : "Active"}</p>
       ${plan.completionDate
      ? `<p>Completed: ${plan.completionDate}</p>`
     : ""}
     <p>${plan.completedBooks.length} of ${plan.selectedBooks.length} books completed</p>
    </div>

      <div class="plan-detail-books">
        ${plan.selectedBooks.map(bookName => {
          const isCompleted = plan.completedBooks.includes(bookName);

          return `
            <label class="plan-book-option">
              <input
                type="checkbox"
                ${isCompleted ? "checked" : ""}
                onchange="toggleCompletedBook('${plan.id}', '${bookName}')"
              >
              <span>${bookName}</span>
            </label>
          `;
        }).join("")}
      </div>
      <div class="plan-reflections">
        <h3>Reflections</h3>
        <p>Record your thoughts, observations, and reflections from this reading plan.</p>

        <textarea
          id="planReflections"
          placeholder="Write your reflections here..."
          oninput="savePlanReflections('${plan.id}', this.value)"
        ></textarea>
      </div>
    </div>
  `;

  const reflectionsField = document.getElementById("planReflections");
  if (reflectionsField) {
    reflectionsField.value = plan.reflections || "";
  }
}
function savePlanReflections(planId, text) {
  const plan = readingPlans.find(item => item.id === planId);
  if (!plan) return;

  plan.reflections = text;
  saveJournalData();
}
/* ==========================================
   READING PLAN BOOK SELECTION
========================================== */

let selectedPlanBooks = [];

function renderPlanBookSelection() {
  const selectionArea = document.getElementById("planBookSelection");

  if (!selectionArea) return;

  selectionArea.innerHTML = bibleBooks.map(book => `
    <label class="plan-book-option">
      <input
        type="checkbox"
        value="${book.name}"
        ${selectedPlanBooks.includes(book.name) ? "checked" : ""}
        onchange="togglePlanBook('${book.name}')"
      >
      <span>${book.name}</span>
    </label>
  `).join("");

  updateSelectedBookCount();
}

function togglePlanBook(bookName) {
  if (selectedPlanBooks.includes(bookName)) {
    selectedPlanBooks = selectedPlanBooks.filter(name => name !== bookName);
  } else {
    selectedPlanBooks.push(bookName);
  }

  updateSelectedBookCount();
}

function updateSelectedBookCount() {
  const countDisplay = document.getElementById("selectedBookCount");

  if (!countDisplay) return;

  countDisplay.textContent =
    `${selectedPlanBooks.length} books selected`;
}

function selectPlanBooks(testament) {
  if (testament === "ALL") {
    selectedPlanBooks = bibleBooks.map(book => book.name);
  } else {
    selectedPlanBooks = bibleBooks
      .filter(book => book.testament === testament)
      .map(book => book.name);
  }

  renderPlanBookSelection();
}

function clearPlanBooks() {
  // Uncheck every book, but leave the plan's name, description and date alone.
  selectedPlanBooks = [];
  renderPlanBookSelection();
}

/* ==========================================
   DATABASE CHECK
========================================== */

console.log("Bible database loaded:", bibleBooks.length, "books");
console.log("Reading records:", readingLog);
console.log("Memorization records:", memorizationLog);
console.log("SCRIPTURE JOURNAL IS WORKING");

/* ==========================================
   NAVIGATION UPDATE
========================================== */

function navigateTo(section) {
  // Older buttons use these names, so point them to the right page.
  const pageNames = {
    reading: "study",
    books: "study",
    memorization: "memory",
    statistics: "stats"
  };

  const page = pageNames[section] || section;

    // Each page gets its own banner title and line. Change here
  const banners = {
    home:   { title: "Scripture Field Journal", subtitle: "Read. Reflect. Return." },
    study:  { title: "Scripture Study",         subtitle: "Meditate On His Promises." },
    memory: { title: "Scripture Memory",        subtitle: "Hide The Word." },
    stats:  { title: "Scripture Stats",         subtitle: "Lamp Unto My Feet." }
  };

  const banner = banners[page];

  if (banner) {
    document.getElementById("headerTitle").textContent = banner.title;
    document.getElementById("headerSubtitle").textContent = banner.subtitle;
  }

  // Show only the sections that belong to this page.
  document.querySelectorAll("[data-page]").forEach(element => {
    element.hidden = element.dataset.page !== page;
  });

  // Light up the matching button in the bottom bar.
  document.querySelectorAll(".nav-item").forEach(button => {
    button.classList.toggle("active", button.dataset.nav === page);
  });

  if (page === "study") {
    renderReadingPlans();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ==========================================
   READING PLAN FORM
========================================== */
function toggleCreatePlanForm() {
  const createPlanArea = document.getElementById("createPlanArea");

  if (!createPlanArea) return;

  createPlanArea.hidden = !createPlanArea.hidden;
}
function initializeReadingPlanForm() {
  const form = document.getElementById("readingPlanForm");

  if (!form) return;

const createPlanArea = document.getElementById("createPlanArea");
if (createPlanArea) {
  createPlanArea.hidden = true;
}
  const startDateInput = document.getElementById("planStartDate");

  if (startDateInput && !startDateInput.value) {
    startDateInput.value = new Date().toLocaleDateString("en-CA");
  }

  renderPlanBookSelection();

  form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("planName").value;
    const description = document.getElementById("planDescription").value;
    const startDate = document.getElementById("planStartDate").value;

    if (selectedPlanBooks.length === 0) {
      alert("Please select at least one Bible book.");
      return;
    }

    createReadingPlan(
      name,
      description,
      selectedPlanBooks,
      startDate
    );

    form.reset();
    document.getElementById("createPlanArea").hidden = true;
    selectedPlanBooks = [];

    startDateInput.value = new Date().toLocaleDateString("en-CA");

    renderPlanBookSelection();
    renderReadingPlans();

    alert("Your reading plan has been created!");
  });
}

initializeReadingPlanForm();


/* ==========================================
   NOTE BROWSER: NEW NOTE FORM
========================================== */


let editingScriptureNoteId = null;

function openNewNoteForm(noteId = null) {
  const noteArea = document.getElementById("newNoteArea");

  if (!noteArea) return;

  const noteToEdit = noteId
    ? scriptureNotes.find(note => note.id === noteId)
    : null;

  if (noteId && !noteToEdit) {
    alert("Could not find that note.");
    return;
  }

  editingScriptureNoteId = noteToEdit ? noteToEdit.id : null;

  noteArea.hidden = false;

  noteArea.innerHTML = `
    <form id="scriptureNoteForm">

      <label for="noteBook">Bible Book</label>
      <select id="noteBook" required>
        <option value="">Choose a book</option>
        ${bibleBooks.map(book => `
          <option value="${book.name}">${book.name}</option>
        `).join("")}
      </select>

      <label for="noteChapter">Chapter</label>
      <select id="noteChapter" required disabled>
        <option value="">Choose a book first</option>
      </select>

      <label for="noteContent">Your Note</label>
      <textarea
        id="noteContent"
        placeholder="Write your thoughts, observations, and reflections..."
        rows="8"
        required
      ></textarea>

            <div class="form-button-row">
        ${noteToEdit ? `
          <button type="button" class="section-button delete-button" id="deleteNoteButton">
            Delete
          </button>
        ` : ""}

        <button type="submit" class="section-button">
          ${noteToEdit ? "Save Changes" : "Save Note"}
        </button>
      </div>

    </form>
  `;

  const bookSelect = document.getElementById("noteBook");
  const chapterSelect = document.getElementById("noteChapter");
  const contentInput = document.getElementById("noteContent");

  bookSelect.addEventListener("change", function() {
    const selectedBook = bibleBooks.find(book => book.name === this.value);

    chapterSelect.innerHTML = '<option value="">Choose a chapter</option>';

    if (!selectedBook) {
      chapterSelect.disabled = true;
      return;
    }

    chapterSelect.disabled = false;

    for (let chapter = 1; chapter <= selectedBook.chapters; chapter++) {
      chapterSelect.innerHTML += `
        <option value="${chapter}">${chapter}</option>
      `;
    }
  });

  if (noteToEdit) {
    bookSelect.value = noteToEdit.book;
    bookSelect.dispatchEvent(new Event("change"));
    chapterSelect.value = noteToEdit.chapter;
    contentInput.value = noteToEdit.content;
  }

    const deleteNoteButton = document.getElementById("deleteNoteButton");

  if (deleteNoteButton) {
    deleteNoteButton.addEventListener("click", () => {
      deleteScriptureNote(editingScriptureNoteId);

      // If you confirmed the delete, close the form.
      const stillExists = scriptureNotes.some(note => note.id === editingScriptureNoteId);

      if (!stillExists) {
        noteArea.hidden = true;
        noteArea.innerHTML = "";
        editingScriptureNoteId = null;
      }
    });
  }
  
  document.getElementById("scriptureNoteForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const book = bookSelect.value;
    const chapter = Number(chapterSelect.value);
    const content = contentInput.value.trim();

    if (!book || !chapter || !content) {
      alert("Please select a book, chapter, and write your note.");
      return;
    }

    if (editingScriptureNoteId) {
      const existingNote = scriptureNotes.find(
        note => note.id === editingScriptureNoteId
      );

      if (!existingNote) return;

      existingNote.book = book;
      existingNote.chapter = chapter;
      existingNote.content = content;

      alert("Your Scripture note has been updated!");
    } else {
      scriptureNotes.push({
        id: crypto.randomUUID(),
        book: book,
        chapter: chapter,
        content: content,
        createdAt: new Date().toISOString()
      });

      alert("Your Scripture note has been saved!");
    }

    saveJournalData();

    noteArea.hidden = true;
    noteArea.innerHTML = "";
    editingScriptureNoteId = null;

    renderNoteSearchResults();
  });
}

function editScriptureNote(noteId) {
  openNewNoteForm(noteId);
}


function deleteScriptureNote(noteId) {
  const noteToDelete = scriptureNotes.find(
    note => note.id === noteId
  );

  if (!noteToDelete) {
    alert("Could not find that reading note.");
    return;
  }

  const confirmed = confirm(
    `Are you sure you want to delete your note for ${noteToDelete.book} ${noteToDelete.chapter}? This cannot be undone.`
  );

  if (!confirmed) return;

  scriptureNotes = scriptureNotes.filter(
    note => note.id !== noteId
  );

  saveJournalData();
  renderNoteSearchResults();

  alert("Your Scripture note has been deleted.");
}

function deleteMemorizationPassage(passageId) {
  const passageToDelete = memorizationLog.find(
    passage => passage.id === passageId
  );

  if (!passageToDelete) {
    alert("Could not find that memorization passage.");
    return;
  }

  const reference =
    `${passageToDelete.book} ${passageToDelete.chapter}:${passageToDelete.startVerse}` +
    (passageToDelete.endVerse ? `-${passageToDelete.endVerse}` : "");

  const confirmed = confirm(
    `Are you sure you want to delete ${reference}? This cannot be undone.`
  );

  if (!confirmed) return;

  memorizationLog = memorizationLog.filter(
    passage => passage.id !== passageId
  );

  saveJournalData();
  refreshMemorizationViews();

  alert("Your memorization passage has been deleted.");
}

function completeMemorizationPassage(passageId) {
  const passage = memorizationLog.find(
    item => item.id === passageId
  );

  if (!passage) {
    alert("Could not find that memorization passage.");
    return;
  }

  const reference =
    `${passage.book} ${passage.chapter}:${passage.startVerse}` +
    (passage.endVerse ? `-${passage.endVerse}` : "");

  const confirmed = confirm(
    `Mark ${reference} as memorized? It will leave your active list but stay saved for review.`
  );

  if (!confirmed) return;

  passage.status = "completed";
  passage.completedAt = new Date().toISOString();

  saveJournalData();
  renderMemorizationPassages();
  renderNoteSearchResults();
}

const newNoteButton = document.getElementById("toggleNewNote");

if (newNoteButton) {
  newNoteButton.addEventListener("click", () => openNewNoteForm());
}


/* ==========================================
   NOTE BROWSER: SEARCH NOTES
========================================== */

function renderNoteSearchResults() {
  const resultsArea = document.getElementById("noteSearchResults");

  if (!resultsArea) return;

  const typeFilter = document.getElementById("noteTypeFilter")?.value || "all";

  // Combine ordinary notes and memorization passages.
  const allEntries = [
    ...scriptureNotes.map(note => ({
      ...note,
      isMemorization: false
    })),

    ...memorizationLog.map(passage => ({
      ...passage,
      content: passage.text,
      reference: `${passage.book} ${passage.chapter}:${passage.startVerse}` +
        (passage.endVerse ? `-${passage.endVerse}` : ""),
      isMemorization: true
    }))
  ];

  // Filter entries by the selected category.
    const searchText = document.getElementById("noteSearchInput")?.value || "";

  const filteredEntries = allEntries.filter(entry => {
    const matchesType =
      typeFilter === "all" ||
      (typeFilter === "notes" && !entry.isMemorization) ||
      (typeFilter === "memorization" && entry.isMemorization);

    return matchesType && matchesSearch(entry, searchText);
  });

  // Sort entries in Bible book and chapter order.
  const bookOrder = bibleBooks.map(book => book.name);

  filteredEntries.sort((a, b) => {
    const bookDifference =
      bookOrder.indexOf(a.book) - bookOrder.indexOf(b.book);

    if (bookDifference !== 0) return bookDifference;

    return a.chapter - b.chapter;
  });

  if (filteredEntries.length === 0) {
    resultsArea.innerHTML = `
      <p class="placeholder-description">
       ${searchText ? "No entries match your search." : "No saved entries in this category yet."}
      </p>
    `;
    return;
  }

  resultsArea.innerHTML = filteredEntries.map(entry => `
    <article class="journey-placeholder note-card">

            ${entry.isMemorization
        ? (entry.status === "completed"
            ? `<span class="memorization-marker memorized-marker">❀</span>`
            : `<span class="memorization-marker">❀</span>`)
        : ""}

      <p class="placeholder-title">
        ${entry.isMemorization ? entry.reference : `${entry.book} ${entry.chapter}`}
      </p>

      ${entry.isMemorization && entry.translation ? `
        <p>${entry.translation}</p>
      ` : ""}

      <p class="placeholder-description">${entry.content}</p>

      <p class="note-date">
        ${new Date(entry.createdAt).toLocaleDateString()}
      </p>

              <div class="note-card-actions">
        ${entry.isMemorization ? `
          <select class="rating-select" aria-label="Memorization rating"
            onchange="setMemorizationRating('${entry.id}', this.value)">
            ${ratingOptionsHTML(getRatingValue(entry))}
          </select>
        ` : ""}

        <button type="button" class="section-button"
          onclick="${entry.isMemorization
            ? `editMemorizationPassage('${entry.id}')`
            : `editScriptureNote('${entry.id}')`}">
          Edit
        </button>
      </div>
    </article>
  `).join("");
}


const noteTypeFilter = document.getElementById("noteTypeFilter");

if (noteTypeFilter) {
  noteTypeFilter.addEventListener("change", renderNoteSearchResults);
}

// Display all saved entries when the page loads.
renderNoteSearchResults();

/* ==========================================
   RECORD SCRIPTURE - SAVE AND DISPLAY
========================================== */


function renderMemorizationPassages() {
  const passageList = document.getElementById("memorizationPassageList");

  if (!passageList) return;

  const savedPassages = memorizationLog.filter(
    passage => passage.status !== "completed"
  );

    // Highest rating first (3, 2, 1), then Bible order within each rating.
  const bookOrder = bibleBooks.map(book => book.name);

  savedPassages.sort((a, b) => {
    const ratingDifference = Number(getRatingValue(b)) - Number(getRatingValue(a));
    if (ratingDifference !== 0) return ratingDifference;

    const bookDifference = bookOrder.indexOf(a.book) - bookOrder.indexOf(b.book);
    if (bookDifference !== 0) return bookDifference;

    if (a.chapter !== b.chapter) return a.chapter - b.chapter;
    return a.startVerse - b.startVerse;
  });

  if (savedPassages.length === 0) {
    passageList.innerHTML = `
      <p class="placeholder-description">
        Your saved passages will appear here.
      </p>
    `;
    return;
  }

  passageList.innerHTML = "";

  savedPassages.forEach(passage => {
    const card = document.createElement("article");
    card.className = "journey-placeholder note-card";

    const reference = document.createElement("h4");
    reference.textContent =
      `${passage.book} ${passage.chapter}:${passage.startVerse}` +
      (passage.endVerse ? `-${passage.endVerse}` : "");

    const translation = document.createElement("p");
    translation.textContent = passage.translation;

    const scriptureText = document.createElement("p");
    scriptureText.textContent = passage.text;
    scriptureText.className = "placeholder-description";

    const date = document.createElement("p");
    date.textContent = `Added ${new Date(passage.createdAt).toLocaleDateString()}`;
    date.className = "note-date";

    const marker = document.createElement("span");
    marker.textContent = "❀";
    marker.className = "memorization-marker";

    const actions = document.createElement("div");
    actions.className = "note-card-actions";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "section-button";
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => {
      editMemorizationPassage(passage.id);
    });

      actions.append(createRatingSelect(passage), editButton);

    card.append(reference, translation, scriptureText, date, marker, actions);
    passageList.appendChild(card);
  });
}


let editingMemorizationId = null;

// Which workspace you clicked Edit from, so saving can take you back.
let memorizationEditReturnTo = null;

function editMemorizationPassage(passageId) {
  const passage = memorizationLog.find(
    item => item.id === passageId
  );

  if (!passage) {
    alert("Could not find that memorization passage.");
    return;
  }

  editingMemorizationId = passageId;
  
  memorizationEditReturnTo = activeQuickAction;

  document.getElementById("memorizationBook").value = passage.book;

  populateMemorizationChapters();

  document.getElementById("memorizationChapter").value = passage.chapter;
  document.getElementById("memorizationStartVerse").value = passage.startVerse;
  document.getElementById("memorizationEndVerse").value = passage.endVerse || "";
  document.getElementById("memorizationTranslation").value = passage.translation;
  document.getElementById("memorizationText").value = passage.text;

    document.getElementById("memorizationWorkspace").hidden = false;
  document.querySelector(".note-browser").hidden = true;
  document.getElementById("reviewWorkspace").hidden = true;
  document.getElementById("quickActionWorkspace").hidden = false;
  activeQuickAction = "memorization";
  document.getElementById("memorizationFormArea").hidden = false;
  
  // Delete only appears while editing.
  document.getElementById("deleteMemorizationButton").hidden = false;

  document.getElementById("memorizationForm").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

const memorizationForm = document.getElementById("memorizationForm");

if (memorizationForm) {
  memorizationForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const existingPassage = editingMemorizationId
      ? memorizationLog.find(passage => passage.id === editingMemorizationId)
      : null;

    const passageData = {
            ...existingPassage,
            id: editingMemorizationId || Date.now().toString(),
      book: document.getElementById("memorizationBook").value,
      chapter: Number(document.getElementById("memorizationChapter").value),
      startVerse: Number(document.getElementById("memorizationStartVerse").value),
      endVerse: document.getElementById("memorizationEndVerse").value
        ? Number(document.getElementById("memorizationEndVerse").value)
        : null,
      translation: document.getElementById("memorizationTranslation").value.trim(),
      text: document.getElementById("memorizationText").value.trim(),
      createdAt: existingPassage?.createdAt || new Date().toISOString(),
     status: existingPassage?.status || "active",
      rating: existingPassage?.rating || 1
    };

    if (
      !passageData.book ||
      !passageData.chapter ||
      !passageData.startVerse ||
      !passageData.translation ||
      !passageData.text ||
      (passageData.endVerse !== null &&
        passageData.endVerse < passageData.startVerse)
    ) {
      alert("Please check your passage details.");
      return;
    }

    if (editingMemorizationId) {
      memorizationLog = memorizationLog.map(passage =>
        passage.id === editingMemorizationId ? passageData : passage
      );
    } else {
      memorizationLog.push(passageData);
    }

     saveJournalData();
    refreshMemorizationViews();

    memorizationForm.reset();
    editingMemorizationId = null;

    const chapterSelect = document.getElementById("memorizationChapter");
    chapterSelect.innerHTML = '<option value="">Ch.</option>';

        document.getElementById("memorizationFormArea").hidden = true;
      
        document.getElementById("deleteMemorizationButton").hidden = true;

    alert("Scripture passage saved.");

        returnAfterMemorizationEdit();

  });
}

renderMemorizationPassages();

/* ==========================================
   MEMORIZATION RATING (1, 2, 3, Complete)
========================================== */

// Passages saved before ratings existed count as 1.
function getRatingValue(passage) {
  if (passage.status === "completed") return "complete";
  return String(passage.rating || 1);
}

function ratingOptionsHTML(selectedValue) {
  const options = [
    { value: "1", label: "1" },
    { value: "2", label: "2" },
    { value: "3", label: "3" },
    { value: "complete", label: "Complete" }
  ];

  return options.map(option => `
    <option value="${option.value}" ${option.value === selectedValue ? "selected" : ""}>
      ${option.label}
    </option>
  `).join("");
}

function createRatingSelect(passage) {
  const select = document.createElement("select");
  select.className = "rating-select";
  select.setAttribute("aria-label", "Memorization rating");
  select.innerHTML = ratingOptionsHTML(getRatingValue(passage));

  select.addEventListener("change", () => {
    setMemorizationRating(passage.id, select.value);
  });

  return select;
}

function setMemorizationRating(passageId, value) {
  const passage = memorizationLog.find(
    item => item.id === passageId
  );

  if (!passage) return;

  if (value === "complete") {
    passage.status = "completed";

    // Remember the first time it was memorized.
    if (!passage.completedAt) {
      passage.completedAt = new Date().toISOString();
    }
  } else {
    passage.status = "active";
    passage.rating = Number(value);
  }

  saveJournalData();
  refreshMemorizationViews();
}

// Redraw every list that shows memorization passages.
function refreshMemorizationViews() {
  renderMemorizationPassages();
  renderNoteSearchResults();
  renderReviewVerses();
  updateMemorizationStats();
}


/* ==========================================
   REVIEW VERSES
========================================== */

function renderReviewVerses() {
  const reviewList = document.getElementById("reviewPassageList");

  if (!reviewList) return;

  const bookOrder = bibleBooks.map(book => book.name);

  const byBibleOrder = (a, b) => {
    const bookDifference =
      bookOrder.indexOf(a.book) - bookOrder.indexOf(b.book);

    if (bookDifference !== 0) return bookDifference;
    if (a.chapter !== b.chapter) return a.chapter - b.chapter;
    return a.startVerse - b.startVerse;
  };

  // Rated 3 (almost memorized) first, then completed passages.
  const almostThere = memorizationLog
    .filter(passage => passage.status !== "completed" && getRatingValue(passage) === "3")
    .sort(byBibleOrder);

  const completed = memorizationLog
    .filter(passage => passage.status === "completed")
    .sort(byBibleOrder);

    const searchText = document.getElementById("reviewSearchInput")?.value || "";

  const reviewPassages = [...almostThere, ...completed].filter(
    passage => matchesSearch(passage, searchText)
  );

  if (reviewPassages.length === 0) {
    reviewList.innerHTML = `
      <p class="placeholder-description">
                ${searchText ? "No passages match your search." : "Passages rated 3 or marked Complete will appear here."}
      </p>
    `;
    return;
  }

  reviewList.innerHTML = "";

  reviewPassages.forEach(passage => {
    const card = document.createElement("article");
    card.className = "journey-placeholder note-card";

    const marker = document.createElement("span");
    marker.textContent = "❀";
    marker.className = passage.status === "completed"
      ? "memorization-marker memorized-marker"
      : "memorization-marker";

    const reference = document.createElement("h4");
    reference.textContent =
      `${passage.book} ${passage.chapter}:${passage.startVerse}` +
      (passage.endVerse ? `-${passage.endVerse}` : "");

    const translation = document.createElement("p");
    translation.textContent = passage.translation;

    const scriptureText = document.createElement("p");
    scriptureText.className = "placeholder-description";
    scriptureText.textContent = passage.text;

    const date = document.createElement("p");
    date.className = "note-date";
    date.textContent = `Added ${new Date(passage.createdAt).toLocaleDateString()}`;

    const actions = document.createElement("div");
    actions.className = "note-card-actions";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "section-button";
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => {
      editMemorizationPassage(passage.id);
    });

    actions.append(createRatingSelect(passage), editButton);

    card.append(marker, reference, translation, scriptureText, date, actions);
    reviewList.appendChild(card);
  });
}

/* ==========================================
   RECORD SCRIPTURE: + NEW SCRIPTURE BUTTON
========================================== */

const newScriptureButton = document.getElementById("toggleNewScripture");

if (newScriptureButton) {
  newScriptureButton.addEventListener("click", () => {
    // Start with an empty form, not in editing mode.
        memorizationEditReturnTo = null;
        document.getElementById("deleteMemorizationButton").hidden = true;
    memorizationForm.reset();
    editingMemorizationId = null;
    document.getElementById("memorizationChapter").innerHTML = '<option value="">Ch.</option>';

    document.getElementById("memorizationFormArea").hidden = false;
  });

}/* ==========================================
   RECORD SCRIPTURE: DELETE WHILE EDITING
========================================== */

const deleteMemorizationButton = document.getElementById("deleteMemorizationButton");

if (deleteMemorizationButton) {
  deleteMemorizationButton.addEventListener("click", () => {
    const passageId = editingMemorizationId;

    if (!passageId) return;

    deleteMemorizationPassage(passageId);

    // If you confirmed the delete, clear the form and close it.
    const stillExists = memorizationLog.some(passage => passage.id === passageId);

    if (!stillExists) {
      memorizationForm.reset();
      editingMemorizationId = null;
      document.getElementById("memorizationChapter").innerHTML = '<option value="">Ch.</option>';
      document.getElementById("memorizationFormArea").hidden = true;
      deleteMemorizationButton.hidden = true;
       returnAfterMemorizationEdit();
    }
  });
}

/* ==========================================
   RECORD SCRIPTURE: GO BACK AFTER EDITING
========================================== */

// After saving or deleting an edit, return to Note Browser or
// Review Verses if that is where you clicked Edit.
function returnAfterMemorizationEdit() {
  const returnTo = memorizationEditReturnTo;
  memorizationEditReturnTo = null;

  if (returnTo === "notes" || returnTo === "review") {
    openQuickAction(returnTo);

    document.getElementById("quickActionWorkspace").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
}

/* ==========================================
   DASHBOARD: MEMORIZATION STATISTICS
========================================== */

// Total verses in the Bible (common English count).
const TOTAL_BIBLE_VERSES = 31102;

function updateMemorizationStats() {
  const countDisplay = document.getElementById("memorizedCount");
  const percentDisplay = document.getElementById("memorizedPercentage");

  if (!countDisplay || !percentDisplay) return;

  // A Set only keeps one copy of each value, so a verse that
  // appears in two completed passages is only counted once.
  const uniqueVerses = new Set();

  memorizationLog
    .filter(passage => passage.status === "completed")
    .forEach(passage => {
      const lastVerse = passage.endVerse || passage.startVerse;

      for (let verse = passage.startVerse; verse <= lastVerse; verse++) {
        uniqueVerses.add(`${passage.book} ${passage.chapter}:${verse}`);
      }
    });

  const verseCount = uniqueVerses.size;
  const percent = (verseCount / TOTAL_BIBLE_VERSES) * 100;

  countDisplay.textContent = verseCount.toLocaleString();

  // The percentage starts very small, so show two decimal places.
  if (verseCount === 0) {
    percentDisplay.textContent = "0%";
  } else if (percent < 0.01) {
    percentDisplay.textContent = "<0.01%";
  } else {
    percentDisplay.textContent = `${percent.toFixed(2)}%`;
  }
}

// Show the numbers as soon as the page loads.
updateMemorizationStats();

/* ==========================================
   DASHBOARD: READING STATISTICS
========================================== */

function updateReadingStats() {
  // Count how many times you've finished each book, across all plans.
  const timesRead = {};

  bibleBooks.forEach(book => {
    timesRead[book.name] = 0;
  });

  readingPlans.forEach(plan => {
    plan.completedBooks.forEach(bookName => {
      if (bookName in timesRead) {
        timesRead[bookName]++;
      }
    });
  });

  const oldTestament = bibleBooks.filter(book => book.testament === "OT");
  const newTestament = bibleBooks.filter(book => book.testament === "NT");

  // A full read-through only counts once EVERY book in the group
  // has been read that many times, so it's the lowest count.
  function readThroughs(books) {
    return Math.min(...books.map(book => timesRead[book.name]));
  }

  function showTestament(books, prefix) {
    const completed = readThroughs(books);

    // Books already read again since the last full read-through.
    const booksThisRound = books.filter(
      book => timesRead[book.name] > completed
    ).length;

    const percent = Math.round((booksThisRound / books.length) * 100);

    document.getElementById(`${prefix}Count`).textContent = completed;
    document.getElementById(`${prefix}BooksRead`).textContent =
      `${booksThisRound} of ${books.length} books`;
    document.getElementById(`${prefix}Percentage`).textContent = `${percent}%`;
    document.getElementById(`${prefix}Progress`).style.width = `${percent}%`;
  }

  showTestament(oldTestament, "oldTestament");
  showTestament(newTestament, "newTestament");

  document.getElementById("wholeBibleCount").textContent = readThroughs(bibleBooks);
}

// Show the numbers as soon as the page loads.
updateReadingStats();

/* ==========================================
   SEARCH (Note Browser and Review Verses)
========================================== */

// Builds a reference like "John 3:16-18" (or "Romans 8" for a reading note).
function entryReference(entry) {
  let reference = `${entry.book} ${entry.chapter}`;

  if (entry.startVerse) {
    reference += `:${entry.startVerse}`;
    if (entry.endVerse) reference += `-${entry.endVerse}`;
  }

  return reference;
}

// True if an entry matches what you typed: a verse like "John 3:16",
// a chapter like "Ps 23", or any word in the text.
function matchesSearch(entry, query) {
  const search = query.trim().toLowerCase();

  if (!search) return true;

  // Try reading it as a reference: book, chapter, and optional verse.
  const reference = search.match(/^(.+?)\s*(\d+)(?::(\d+))?$/);

  if (reference) {
    const bookPart = reference[1].trim();
    const chapter = Number(reference[2]);
    const verse = reference[3] ? Number(reference[3]) : null;

    if (entry.book.toLowerCase().startsWith(bookPart)) {
      if (entry.chapter !== chapter) return false;

      // Reading notes cover a whole chapter, so any verse matches.
      if (verse === null || !entry.startVerse) return true;

      const lastVerse = entry.endVerse || entry.startVerse;
      return verse >= entry.startVerse && verse <= lastVerse;
    }
  }

  // Otherwise, look for the words anywhere in the entry.
  const searchableText = [
    entryReference(entry),
    entry.text || entry.content || "",
    entry.translation || ""
  ].join(" ").toLowerCase();

  return searchableText.includes(search);
}

// Re-run the lists every time you type.
document.getElementById("noteSearchInput")
  ?.addEventListener("input", renderNoteSearchResults);

document.getElementById("reviewSearchInput")
  ?.addEventListener("input", renderReviewVerses);

