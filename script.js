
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
    readChapters: {},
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
  const pinnedList = document.getElementById("pinnedPlansList");
  const otherList = document.getElementById("readingPlansList");
  const completedList = document.getElementById("completedReadingPlansList");

  if (!pinnedList || !otherList || !completedList) return;

  // Coming back from an open plan: show the overview again.
  document.getElementById("studyOverview").hidden = false;
  document.getElementById("planDetail").hidden = true;

  // Plans waiting for a later month (or "someday") live in the
  // Study Calendar instead of here.
    const activePlans = readingPlans.filter(plan =>
    plan.status !== "completed" && planSchedule(plan) === "now"
  );

  const completedPlans = readingPlans.filter(plan => plan.status === "completed");

  pinnedList.innerHTML = activePlans
    .filter(plan => plan.pinned)
    .map(createPlanCard)
    .join("");

  otherList.innerHTML = activePlans
    .filter(plan => !plan.pinned)
    .map(createPlanCard)
    .join("") + `
            <div class="plan-card plan-card-new">
        <span class="plan-card-plus">+</span>
        <span class="plan-card-name">Start something new</span>
        <span class="new-choices">
          <button type="button" class="tiny-button" onclick="toggleCreatePlanForm()">Reading plan</button>
          <button type="button" class="tiny-button" onclick="toggleCreateStudyForm()">Study</button>
        </span>
      </div>
    `;

  completedList.innerHTML = completedPlans.map(createPlanCard).join("");

    renderStudyCalendar();

}

function createPlanCard(plan) {
  if (plan.kind === "study") return createStudyCard(plan);

  const totalChapters = planChapterTotal(plan);
  const readCount = planChaptersReadCount(plan);
  const percent = totalChapters ? Math.round((readCount / totalChapters) * 100) : 0;
  const next = nextPlanChapter(plan);

  const footer = plan.status === "completed" || !next
    ? `Finished ${formatPlanDate(plan.completionDate)}`
    : `Up next: <strong>${next.book} ${next.chapter}</strong>
       <button type="button" class="next-check" aria-label="Mark ${next.book} ${next.chapter} read"
         onclick="event.stopPropagation(); markNextChapterRead('${plan.id}')">✓</button>`;

  return `
    <div class="plan-card ${plan.pinned ? "is-pinned" : "is-compact"}"
      role="button" tabindex="0"
      onclick="openReadingPlan('${plan.id}')">

      <button type="button" class="plan-card-ribbon"
        title="${plan.pinned ? "Unpin" : "Pin to the top"}"
        aria-label="${plan.pinned ? "Unpin" : "Pin to the top"}"
        onclick="event.stopPropagation(); togglePinned('${plan.id}')"></button>

      <span class="plan-card-name">${escapeHTML(plan.name)}</span>
      ${plan.pinned ? `<span class="plan-card-description">${escapeHTML(plan.description) || "Reading plan"}</span>` : ""}

      <span class="plan-card-track">
        <span class="plan-card-fill" style="width: ${percent}%"></span>
      </span>

      <span class="plan-card-meta">
        <span>${readCount.toLocaleString()} of ${totalChapters.toLocaleString()} chapters</span>
        <span>${percent}%</span>
      </span>

      <span class="plan-card-next">${footer}</span>
    </div>
  `;
}

function togglePinned(planId) {
  const plan = readingPlans.find(item => item.id === planId);

  if (!plan) return;

  plan.pinned = !plan.pinned;

  saveJournalData();
  renderReadingPlans();
}

// Turns "2026-05-02" into "May 2, 2026".
function formatPlanDate(dateText) {
  if (!dateText) return "";

  return new Date(`${dateText}T00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}

/* ==========================================
   BOOK COMPLETION TRACKING
========================================== */

function toggleCompletedBook(planId, bookName) {
  const plan = readingPlans.find(item => item.id === planId);

  if (!plan) return;

  const total = chapterCount(bookName);
  const allRead = chaptersRead(plan, bookName).length === total;

  plan.readChapters[bookName] = allRead
    ? []
    : Array.from({ length: total }, (_, index) => index + 1);

  finishPlanChange(plan, true);
}

/* ==========================================
   OPEN A READING PLAN
========================================== */

function openReadingPlan(planId) {
  const plan = readingPlans.find(item => item.id === planId);

  if (!plan) return;
  if (plan.kind === "study") return openStudy(plan);

  const planDetail = document.getElementById("planDetail");

  // Show just this plan.
  document.getElementById("studyOverview").hidden = true;
  planDetail.hidden = false;

  const books = planBooksInOrder(plan);
  const totalChapters = planChapterTotal(plan);
  const readCount = planChaptersReadCount(plan);

  planDetail.innerHTML = `
    <div class="journey-card">

      <div class="plan-detail-top">
        <button type="button" class="tiny-button plan-delete-button"
          onclick="deleteReadingPlan('${plan.id}')">
          Delete
        </button>

                <button type="button" class="tiny-button plan-edit-button"
          onclick="editPlanDetails('${plan.id}')">
          Edit
        </button>

        <button type="button" class="section-button" onclick="renderReadingPlans()">
          Back to Reading Plans
        </button>
      </div>

      <div class="journey-intro">
                <input type="text" class="plan-title-input" id="planTitleInput" aria-label="Name"
          oninput="savePlanText('${plan.id}', 'name', this.value)"
          onblur="restorePlanName('${plan.id}', this)">
        <textarea class="plan-notes-input" id="planNotesInput" rows="1" aria-label="Description"
          placeholder="Add a description"
          oninput="savePlanText('${plan.id}', 'description', this.value)"></textarea>
        <p>Started: ${formatPlanDate(plan.startDate)}</p>
        ${plan.completionDate ? `<p>Completed: ${formatPlanDate(plan.completionDate)}</p>` : ""}
        <p>${readCount} of ${totalChapters} chapters read · ${plan.completedBooks.length} of ${books.length} books</p>
      </div>

      <div class="plan-chapter-books">
        ${books.map(bookName => {
          const total = chapterCount(bookName);
          const read = chaptersRead(plan, bookName);
          const isOpen = openPlanBook === bookName;

          return `
            <div class="chapter-book ${read.length === total ? "is-done" : ""} ${isOpen ? "is-open" : ""}">
              <div class="chapter-book-row">
                <button type="button" class="chapter-book-check"
                  aria-label="${read.length === total ? "Unmark" : "Mark"} all of ${bookName}"
                  onclick="toggleCompletedBook('${plan.id}', '${bookName}')">✓</button>

                <button type="button" class="chapter-book-name" onclick="toggleOpenPlanBook('${plan.id}', '${bookName}')">
                  <span>${bookName}</span>
                  <span class="chapter-book-count">${read.length}/${total} ${isOpen ? "▴" : "▾"}</span>
                </button>
              </div>

              ${isOpen ? `
                <div class="chapter-chips">
                  ${Array.from({ length: total }, (_, index) => index + 1).map(chapter => `
                    <button type="button"
                      class="chapter-chip ${read.includes(chapter) ? "is-read" : ""}"
                      aria-label="${bookName} ${chapter}"
                      onclick="toggleChapter('${plan.id}', '${bookName}', ${chapter})">${chapter}</button>
                  `).join("")}
                </div>
              ` : ""}
            </div>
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

  document.getElementById("planReflections").value = plan.reflections || "";
    fillPlanText(plan);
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
  const addMenu = document.getElementById("planBookAdd");

  if (!selectionArea || !addMenu) return;

  // Chosen books, shown in Bible order, each with a × to remove it.
  const chosen = bibleBooks
    .map(book => book.name)
    .filter(name => selectedPlanBooks.includes(name));

  selectionArea.innerHTML = chosen.map(name => `
    <span class="plan-book-tag">
      ${name}
      <button type="button" aria-label="Remove ${name}" onclick="removePlanBook('${name}')">×</button>
    </span>
  `).join("");

  // The menu only offers books that aren't chosen yet.
  addMenu.innerHTML = `<option value="">+ Add a book</option>` + bibleBooks
    .filter(book => !selectedPlanBooks.includes(book.name))
    .map(book => `<option value="${book.name}">${book.name}</option>`)
    .join("");

  updateSelectedBookCount();
}

function addPlanBook(menu) {
  if (!menu.value) return;

  selectedPlanBooks.push(menu.value);
  renderPlanBookSelection();
}

function removePlanBook(bookName) {
  selectedPlanBooks = selectedPlanBooks.filter(name => name !== bookName);
  renderPlanBookSelection();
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
        renderRoadmap(); // sized now that the page is showing, so the car is placed right
  }

    if (page === "home") {
    renderJourneyBookcase();
  }
    if (page === "memory") {
    renderMemoryPage();
  }
    if (page === "stats") {
    renderStatsPage();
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

      // Only one "new" form open at a time.
  document.getElementById("createStudyArea").hidden = true;

  if (!createPlanArea.hidden) {
    createPlanArea.scrollIntoView({ behavior: "smooth", block: "start" });
  }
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
    // How many times you've finished each book: your plans,
  // plus any counts you've changed on the Stats page.
  const timesRead = bookReadCounts();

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
        // The Browse dropdown lists only the books counted in that %.
    const list = document.getElementById(`${prefix}BookList`);

    if (list) {
      const readNames = books
        .filter(book => timesRead[book.name] > completed)
        .map(book => book.name);

      list.innerHTML = readNames.length
        ? readNames.map(name => `<span class="testament-book">${name}</span>`).join("")
        : `<p class="testament-empty">No books finished yet this time through.</p>`;
    }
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

/* ==========================================
   STUDY: BOOKSHELF
========================================== */

const BOOK_COLORS = [
  "#A0A387", "#d6ccba", "#C9A9A6", "#8EA0B5",
  "#D3D1C4", "#D0A895", "#E8DBA6", "#A7A2B8"
];

// Slightly uneven widths so the stack looks real.
const BOOK_WIDTHS = [92, 80, 96, 74, 86, 90, 78];

let bookshelf = loadBookshelf();
let bookFormOpen = false;
let selectedBookId = null;

function loadBookshelf() {
  try {
    return JSON.parse(localStorage.getItem("scriptureBookshelf")) || [];
  } catch {
    return [];
  }
}

function saveBookshelf() {
  localStorage.setItem("scriptureBookshelf", JSON.stringify(bookshelf));
}

// Makes typed text safe to show inside HTML.
function escapeHTML(text) {
  const div = document.createElement("div");
  div.textContent = text ?? "";
  return div.innerHTML;
}

function renderBookshelf() {
  const stack = document.getElementById("bookStack");

  if (!stack) return;

  const form = bookFormOpen ? `
    <form class="book-form" onsubmit="saveNewBook(event)">
      <input type="text" id="newBookTitle" placeholder="Title" required>
      <input type="text" id="newBookAuthor" placeholder="Author">
      <div class="book-form-buttons">
        <button type="button" class="tiny-button" onclick="closeBookForm()">Cancel</button>
        <button type="submit" class="tiny-button">Add book</button>
      </div>
    </form>
  ` : "";

    // Only books you haven't read yet. Finished ones move to Your Journey on Home.
  const toRead = bookshelf.filter(book => !book.read);

  const books = toRead.map((book, index) => `
    <div class="stack-book"
      data-id="${book.id}"
      style="background: ${book.color};
             width: ${BOOK_WIDTHS[index % BOOK_WIDTHS.length]}%;
             margin-left: ${(index % 3) * 3}%;">

      <span class="stack-title">${escapeHTML(book.title)}</span>
      <span class="stack-author">${escapeHTML(book.author)}</span>

      ${selectedBookId === book.id ? `
        <span class="book-actions">
          <button type="button" class="tiny-button" onclick="toggleBookRead('${book.id}')">
              Mark read
          </button>
          <button type="button" class="tiny-button" onclick="removeBook('${book.id}')">Remove</button>
        </span>
      ` : ""}

      <span class="book-grip" aria-label="Drag to reorder">⋮⋮</span>
    </div>
  `).join("");

    const empty = !toRead.length && !bookFormOpen
    ? `<p class="bookshelf-empty">Books you'd like to read will stack up here.</p>`
    : "";

  stack.innerHTML = form + books + empty;

  if (bookFormOpen) {
    document.getElementById("newBookTitle").focus();
  }

  makeSortable(stack, ".stack-book", moveBook, element => {
    // A tap (not a drag) shows or hides that book's buttons.
    const id = element.dataset.id;
    selectedBookId = selectedBookId === id ? null : id;
    renderBookshelf();
  });
}

function addBook() {
  bookFormOpen = !bookFormOpen;
  renderBookshelf();
}

function closeBookForm() {
  bookFormOpen = false;
  renderBookshelf();
}

function saveNewBook(event) {
  event.preventDefault();

  // A random color, but not the same as the book on top.
  const topColor = bookshelf[0]?.color;
  const choices = BOOK_COLORS.filter(color => color !== topColor);
  const color = choices[Math.floor(Math.random() * choices.length)];

  bookshelf.unshift({
    id: Date.now().toString(),
    title: document.getElementById("newBookTitle").value.trim(),
    author: document.getElementById("newBookAuthor").value.trim(),
    color: color,
    read: false
  });

  saveBookshelf();
  bookFormOpen = false;
  renderBookshelf();
}

function toggleBookRead(bookId) {
  const book = bookshelf.find(item => item.id === bookId);

  if (!book) return;

    book.read = !book.read;

  // The day you finished it, so it takes its place on the Home bookcase.
  book.readAt = book.read ? new Date().toISOString() : null;

  selectedBookId = null;
  saveBookshelf();
  renderBookshelf();
  renderJourneyBookcase();
}

function removeBook(bookId) {
  const book = bookshelf.find(item => item.id === bookId);

  if (!book || !confirm(`Remove "${book.title}" from your bookshelf?`)) return;

  bookshelf = bookshelf.filter(item => item.id !== bookId);
  selectedBookId = null;
  saveBookshelf();
  renderBookshelf();
}

// The stack only shows unread books, so reorder those and keep the read ones after them.
function moveBook(fromIndex, toIndex) {
  const toRead = bookshelf.filter(book => !book.read);
  const read = bookshelf.filter(book => book.read);

  const [book] = toRead.splice(fromIndex, 1);
  toRead.splice(toIndex, 0, book);
  bookshelf = [...toRead, ...read];

  saveBookshelf();
  renderBookshelf();
}


/* ==========================================
   DRAG TO REORDER (mouse and touch)
========================================== */

// Lets the items in a list be dragged up and down by their grip.
// onReorder(from, to) runs after a drag; onTap(item) runs after a tap.
function makeSortable(container, itemSelector, onReorder, onTap) {
  container.querySelectorAll(itemSelector).forEach(item => {
    item.addEventListener("pointerdown", startPointer);
  });

  function startPointer(event) {
    // Let buttons inside the item work normally.
    if (event.target.closest("button, input, select, textarea, a")) return;

    const item = event.currentTarget;
    const onGrip = event.target.closest(".book-grip, .planner-grip");

    // On touch screens only the grip drags, so swiping can still scroll.
    if (event.pointerType !== "mouse" && !onGrip) {
      item.addEventListener("pointerup", () => onTap?.(item), { once: true });
      return;
    }

    const items = [...container.querySelectorAll(itemSelector)];
    const startIndex = items.indexOf(item);
    const startY = event.clientY;

    // Remember where every other item's middle is.
    const middles = items
      .filter(other => other !== item)
      .map(other => {
        const box = other.getBoundingClientRect();
        return box.top + box.height / 2;
      });

    let dragging = false;
    let targetIndex = startIndex;

    // Keep getting move events even if the pointer leaves the item.
    try { item.setPointerCapture(event.pointerId); } catch {}

    function move(moveEvent) {
      const distance = moveEvent.clientY - startY;

      if (!dragging && Math.abs(distance) < 6) return;

      dragging = true;
      item.classList.add("is-dragging");
      item.style.transform = `translateY(${distance}px)`;

      // The new spot is after every item whose middle is above the pointer.
      targetIndex = middles.filter(middle => middle < moveEvent.clientY).length;
    }

    function end() {
      item.removeEventListener("pointermove", move);
      item.removeEventListener("pointerup", end);
      item.removeEventListener("pointercancel", end);
      item.classList.remove("is-dragging");
      item.style.transform = "";

      if (dragging) {
        if (targetIndex !== startIndex) onReorder(startIndex, targetIndex);
      } else {
        onTap?.(item);
      }
    }

    item.addEventListener("pointermove", move);
    item.addEventListener("pointerup", end);
    item.addEventListener("pointercancel", end);
  }
}

renderBookshelf();

/* ==========================================
   STUDY: ROADMAP AND TOPIC PLANNER
========================================== */

const ROAD_STOPS = 4;  // upcoming topics shown on the road

// Where stops sit along the road (0 = start, 1 = end).
const STOP_SPOTS = [0.14, 0.33, 0.52, 0.7, 0.86];

const ROAD_PATH = "M 20 240 C 140 245, 90 160, 200 160 S 300 90, 390 110 S 480 60, 540 40";

let roadmapTopics = loadRoadmap();
let topicFormOpen = false;
let editingTopicId = null;
let roadStops = [];
let finishedListOpen = false;
let selectedFinishedId = null;

function loadRoadmap() {
  try {
    return JSON.parse(localStorage.getItem("scriptureRoadmap")) || [];
  } catch {
    return [];
  }
}

function saveRoadmap() {
  localStorage.setItem("scriptureRoadmap", JSON.stringify(roadmapTopics));
}

function upcomingTopics() {
  return roadmapTopics.filter(topic => !topic.done);
}

function finishedTopics() {
  // Oldest first, so the last one is the most recently finished.
  return roadmapTopics
    .filter(topic => topic.done)
    .sort((a, b) => (a.doneAt || "").localeCompare(b.doneAt || ""));
}

function renderRoadmap() {
  const svg = document.getElementById("roadmapSvg");
  const stopsLayer = document.getElementById("roadmapStops");

  if (!svg || !stopsLayer) return;

  svg.innerHTML = `<path d="${ROAD_PATH}" class="roadmap-road"/>`;

  const road = svg.querySelector("path");
  const roadLength = road.getTotalLength();

  // Turns a spot on the road into a position inside the map box.
  function pointAt(distance) {
    const point = road.getPointAtLength(distance);
    return { left: (point.x / 600) * 100, top: (point.y / 260) * 100 };
  }

  // The most recently finished topic, then the next few.
  const lastFinished = finishedTopics().at(-1);
  roadStops = [
    ...(lastFinished ? [lastFinished] : []),
    ...upcomingTopics().slice(0, ROAD_STOPS)
  ];

  let html = roadStops.map((topic, index) => {
    const spot = pointAt(roadLength * STOP_SPOTS[index]);

    return `
      <button type="button" class="roadmap-stop ${topic.done ? "is-done" : ""}"
        style="left: ${spot.left}%; top: ${spot.top}%"
        onclick="showTopicPopup(${index})"
        aria-label="${escapeHTML(topic.title)}">
        <span class="roadmap-stop-label ${index % 2 ? "is-below" : ""}">${escapeHTML(topic.title)}</span>
      </button>
    `;
  }).join("");

  // The car waits just before the next topic.
  const carStop = lastFinished ? 1 : 0;

  if (roadStops[carStop]) {
        // Back up at least 44 road units, and on small screens keep backing up
    // until the car is clear of the stop (half the car + the stop + a little gap).
    const box = svg.getBoundingClientRect();
    const stopDistance = roadLength * STOP_SPOTS[carStop];
    const stopPoint = road.getPointAtLength(stopDistance);
    let carDistance = stopDistance - 44;

    function pixelsApart(distance) {
      const point = road.getPointAtLength(distance);
      return Math.hypot(
        (point.x - stopPoint.x) * box.width / 600,
        (point.y - stopPoint.y) * box.height / 260
      );
    }

    const clearance = window.innerWidth <= 600 ? 32 : 40;

    if (box.width) {
      while (carDistance > 0 && pixelsApart(carDistance) < clearance) carDistance -= 2;
    }

    const spot = pointAt(Math.max(carDistance, 0));

    html += `
      <span class="roadmap-car" style="left: ${spot.left}%; top: ${spot.top}%" aria-hidden="true">
        <svg viewBox="0 0 64 40">
          <path d="M8 28 C4 28 3 25 4 22 L8 21 L15 9 C17 6 19 5 23 5 L37 5 C41 5 43 6 46 9 L53 19 L58 20 C61 21 62 24 61 28 Z"/>
          <path d="M19 19 L23 10 L30 10 L30 19 Z M34 19 L34 10 L40 10 C42 10 43 11 44 12 L49 19 Z" class="car-window"/>
          <circle cx="18" cy="29" r="7.5"/>
          <circle cx="47" cy="29" r="7.5"/>
          <circle cx="18" cy="29" r="3" class="car-window"/>
          <circle cx="47" cy="29" r="3" class="car-window"/>
        </svg>
      </span>
    `;
  }

  if (!roadmapTopics.length) {
    html += `<p class="roadmap-empty">Tap the sun to add topics you'd like to study.</p>`;
  }

  html += `<div class="roadmap-popup" id="roadmapPopup" hidden></div>`;

  stopsLayer.innerHTML = html;
}

function showTopicPopup(index) {
  const topic = roadStops[index];
  const popup = document.getElementById("roadmapPopup");
  const stop = document.querySelectorAll(".roadmap-stop")[index];

  if (!topic || !popup || !stop) return;

  // Tapping the same stop again closes it.
  if (!popup.hidden && popup.dataset.topicId === topic.id) {
    popup.hidden = true;
    return;
  }

  popup.dataset.topicId = topic.id;
  popup.innerHTML = `
    <p class="roadmap-popup-title">${escapeHTML(topic.title)}</p>
    <p class="roadmap-popup-notes">${escapeHTML(topic.notes) || "No notes yet."}</p>
    <div class="roadmap-popup-actions">
      <button type="button" class="tiny-button" onclick="toggleTopicDone('${topic.id}')">
        ${topic.done ? "Not done" : "Mark done"}
      </button>
      <button type="button" class="tiny-button" onclick="editTopic('${topic.id}')">Edit</button>
      <button type="button" class="tiny-button" onclick="closeTopicPopup()">Close</button>
    </div>
  `;

  popup.style.top = stop.style.top;

  // Low stops open the popup upward so it stays inside the card.
  popup.classList.toggle("opens-up", parseFloat(stop.style.top) > 50);
  popup.hidden = false;

  // Center it under the stop, but keep it inside the map's edges.
  const mapWidth = popup.parentElement.offsetWidth;
  const half = popup.offsetWidth / 2;
  const stopX = (parseFloat(stop.style.left) / 100) * mapWidth;
  popup.style.left = `${Math.min(Math.max(stopX, half), mapWidth - half)}px`;
}

function closeTopicPopup() {
  document.getElementById("roadmapPopup").hidden = true;
}

function toggleTopicDone(topicId) {
  const topic = roadmapTopics.find(item => item.id === topicId);

  if (!topic) return;

  topic.done = !topic.done;
  topic.doneAt = topic.done ? new Date().toISOString() : null;

  saveRoadmap();
  renderRoadmap();
  renderTopicPlanner();
}

function editTopic(topicId) {
  editingTopicId = topicId;
  topicFormOpen = false;

  document.getElementById("topicPlanner").hidden = false;
  renderTopicPlanner();
  closeTopicPopup();

  document.getElementById("topicPlanner").scrollIntoView({ behavior: "smooth", block: "start" });
}

function toggleTopicPlanner() {
  const planner = document.getElementById("topicPlanner");

  planner.hidden = !planner.hidden;
  editingTopicId = null;
  topicFormOpen = false;

  renderTopicPlanner();
}

function renderTopicPlanner() {
  const body = document.getElementById("topicPlannerBody");

  if (!body) return;

  const upcoming = upcomingTopics();
  const finished = finishedTopics();

  function topicForm(topic) {
    return `
      <form class="topic-form" onsubmit="saveTopic(event, '${topic?.id || ""}')">
        <input type="text" id="topicTitleInput" placeholder="Topic, like 'The Tabernacle'"
          value="${escapeHTML(topic?.title)}" required>
        <textarea id="topicNotesInput" placeholder="Notes, passages, questions...">${escapeHTML(topic?.notes)}</textarea>
        <div class="form-button-row">
          ${topic ? `<button type="button" class="tiny-button" onclick="deleteTopic('${topic.id}')">Delete</button>` : ""}
          <button type="button" class="tiny-button" onclick="cancelTopicForm()">Cancel</button>
          <button type="submit" class="tiny-button">${topic ? "Save" : "Add topic"}</button>
        </div>
      </form>
    `;
  }

  const rows = upcoming.map((topic, index) => {
    const onRoad = index < ROAD_STOPS;

    const row = editingTopicId === topic.id
      ? `<li class="planner-editing">${topicForm(topic)}</li>`
      : `
        <li class="planner-item ${onRoad ? "on-map" : ""}" data-id="${topic.id}">
          <span class="planner-grip" aria-label="Drag to reorder">⋮⋮</span>
          <span class="planner-number">${onRoad ? index + 1 : ""}</span>
          <span class="planner-text">
            <strong>${escapeHTML(topic.title)}</strong>
            ${topic.notes ? `<small>${escapeHTML(topic.notes)}</small>` : ""}
          </span>
          ${onRoad ? `<span class="planner-badge">On the road</span>` : ""}
        </li>
      `;

    const divider = index === ROAD_STOPS - 1 && upcoming.length > ROAD_STOPS
      ? `<li class="planner-divider">Waiting their turn</li>`
      : "";

    return row + divider;
  }).join("");

  const editingFinished = finished.find(topic => topic.id === editingTopicId);

  body.innerHTML = `
    <div class="planner-head">
      <p class="study-label">Topics to study</p>
      <button type="button" class="tiny-button" onclick="openTopicForm()">+ Add a topic</button>
    </div>

    <p class="planner-hint">Drag to set your order. The top ${ROAD_STOPS} ride on the road. Tap a topic to edit it.</p>

    ${topicFormOpen ? topicForm(null) : ""}
    ${editingFinished ? topicForm(editingFinished) : ""}

    <ol class="planner-list" id="plannerList">
      ${rows || `<li class="planner-hint">No topics yet. Add one to start your road.</li>`}
    </ol>

        ${finished.length ? `
      <details class="planner-finished-list" ${finishedListOpen ? "open" : ""}
        ontoggle="finishedListOpen = this.open">
        <summary>Finished: ${finished.length} ${finished.length === 1 ? "topic" : "topics"}</summary>
        ${finished.slice().reverse().map(topic => `
          <span class="planner-finished-item">
            <button type="button" class="finished-chip" onclick="toggleFinishedTopic('${topic.id}')">
              ${escapeHTML(topic.title)}
            </button>

            ${selectedFinishedId === topic.id ? `
              <span class="finished-popup">
                <span class="roadmap-popup-title">${escapeHTML(topic.title)}</span>
                <span class="roadmap-popup-notes">${escapeHTML(topic.notes) || "No notes."}</span>
                <span class="roadmap-popup-actions">
                  <button type="button" class="tiny-button" onclick="toggleTopicDone('${topic.id}')">Undo</button>
                  <button type="button" class="tiny-button" onclick="deleteTopic('${topic.id}')">Delete</button>
                  <button type="button" class="tiny-button" onclick="toggleFinishedTopic('${topic.id}')">Close</button>
                </span>
              </span>
            ` : ""}
          </span>
        `).join("")}
      </details>
    ` : ""}
  `;

  const list = document.getElementById("plannerList");

  makeSortable(list, ".planner-item", moveTopic, item => editTopic(item.dataset.id));

  if (topicFormOpen || editingTopicId) {
    document.getElementById("topicTitleInput")?.focus();
  }
}

// Tapping a finished topic shows its notes with Undo and Delete.
function toggleFinishedTopic(topicId) {
  selectedFinishedId = selectedFinishedId === topicId ? null : topicId;
  renderTopicPlanner();
}

function openTopicForm() {
  topicFormOpen = true;
  editingTopicId = null;
  renderTopicPlanner();
}

function cancelTopicForm() {
  topicFormOpen = false;
  editingTopicId = null;
  renderTopicPlanner();
}

function saveTopic(event, topicId) {
  event.preventDefault();

  const title = document.getElementById("topicTitleInput").value.trim();
  const notes = document.getElementById("topicNotesInput").value.trim();

  const topic = roadmapTopics.find(item => item.id === topicId);

  if (topic) {
    topic.title = title;
    topic.notes = notes;
  } else {
    // New topics go to the end of the line.
    roadmapTopics.push({
      id: Date.now().toString(),
      title: title,
      notes: notes,
      done: false,
      doneAt: null
    });
  }

  saveRoadmap();
  topicFormOpen = false;
  editingTopicId = null;

  renderRoadmap();
  renderTopicPlanner();
}

function deleteTopic(topicId) {
  const topic = roadmapTopics.find(item => item.id === topicId);

  if (!topic || !confirm(`Delete "${topic.title}" from your roadmap?`)) return;

  roadmapTopics = roadmapTopics.filter(item => item.id !== topicId);
  editingTopicId = null;

  saveRoadmap();
  renderRoadmap();
  renderTopicPlanner();
}

function moveTopic(fromIndex, toIndex) {
  // Reorder only the upcoming topics; finished ones keep their place.
  const upcoming = upcomingTopics();
  const [topic] = upcoming.splice(fromIndex, 1);
  upcoming.splice(toIndex, 0, topic);

  roadmapTopics = [...upcoming, ...roadmapTopics.filter(item => item.done)];

  saveRoadmap();
  renderRoadmap();
  renderTopicPlanner();
}

renderRoadmap();
renderTopicPlanner();


/* ==========================================
   STUDY: MONTHLY CALENDAR
========================================== */

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

let monthNotes = loadMonthNotes();
let selectedMonth = null;

function loadMonthNotes() {
  try {
    return JSON.parse(localStorage.getItem("scriptureMonthNotes")) || {};
  } catch {
    return {};
  }
}

function saveMonthNotes() {
  localStorage.setItem("scriptureMonthNotes", JSON.stringify(monthNotes));
}

// "2027-01" style keys, so months sort in order as text.
function monthKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function currentMonthKey() {
  return monthKey(new Date());
}

// The next 12 months, starting with this one.
function upcomingMonths() {
  const today = new Date();

  return Array.from({ length: 12 }, (_, index) => {
    const date = new Date(today.getFullYear(), today.getMonth() + index, 1);
    return { key: monthKey(date), date: date };
  });
}

function monthLabel(key, short = false) {
  const [year, month] = key.split("-").map(Number);
  const name = MONTH_NAMES[month - 1];
  return short ? `${name.slice(0, 3)} ${year}` : `${name} ${year}`;
}

// Where a plan currently sits: "now", a future month key, or "someday".
function planSchedule(plan) {
  if (plan.archived) return "someday";
  if (plan.startMonth && plan.startMonth > currentMonthKey()) return plan.startMonth;
  return "now";
}

function scheduledPlans() {
  return readingPlans.filter(plan => plan.status !== "completed");
}

function scheduleSelect(plan) {
  const value = planSchedule(plan);

  const options = upcomingMonths().map((month, index) => {
    const optionValue = index === 0 ? "now" : month.key;
    const label = index === 0 ? "This month" : monthLabel(month.key, true);
    return `<option value="${optionValue}" ${optionValue === value ? "selected" : ""}>${label}</option>`;
  }).join("");

  return `
    <select class="schedule-select" aria-label="When to read ${escapeHTML(plan.name)}"
      onchange="schedulePlan('${plan.id}', this.value)">
      ${options}
      <option value="someday" ${value === "someday" ? "selected" : ""}>Someday</option>
    </select>
  `;
}

function schedulePlan(planId, value) {
  const plan = readingPlans.find(item => item.id === planId);

  if (!plan) return;

  if (value === "someday") {
    plan.archived = true;
    plan.startMonth = null;
  } else if (value === "now") {
    plan.archived = false;
    plan.startMonth = null;
  } else {
    plan.archived = false;
    plan.startMonth = value;
  }

  saveJournalData();
  renderReadingPlans();
}

function selectMonth(key) {
  selectedMonth = selectedMonth === key ? null : key;
  renderStudyCalendar();
}

function saveMonthNote(key, text) {
  if (text.trim()) {
    monthNotes[key] = text;
  } else {
    delete monthNotes[key];
  }

  saveMonthNotes();

  // Update just the tile's preview so typing isn't interrupted.
  const preview = document.querySelector(`.month-tile[data-month="${key}"] .month-note`);
  if (preview) preview.textContent = text;
}

function renderStudyCalendar() {
  const body = document.getElementById("studyCalendarBody");

  if (!body) return;

  const months = upcomingMonths();
  const plans = scheduledPlans();

  const tiles = months.map((month, index) => {
    const value = index === 0 ? "now" : month.key;
    const monthPlans = plans.filter(plan => planSchedule(plan) === value);
    const showYear = index === 0 || month.date.getMonth() === 0;

    return `
      <button type="button"
        class="month-tile ${index === 0 ? "is-now" : ""} ${selectedMonth === month.key ? "is-selected" : ""}"
        data-month="${month.key}"
        onclick="selectMonth('${month.key}')">
        <span class="month-name">
          ${MONTH_NAMES[month.date.getMonth()].slice(0, 3)}
          ${showYear ? `<small>${month.date.getFullYear()}</small>` : ""}
        </span>
        ${monthPlans.map(plan => `<span class="month-chip">${escapeHTML(plan.name)}</span>`).join("")}
        <span class="month-note">${escapeHTML(monthNotes[month.key] || "")}</span>
      </button>
    `;
  }).join("");

  body.innerHTML = `
    <div class="month-grid">${tiles}</div>
    ${selectedMonth ? monthPanel(selectedMonth) : `<p class="calendar-hint">Tap a month to plan it.</p>`}
    ${somedayList()}
  `;
}

function monthPanel(key) {
  const isNow = key === currentMonthKey();
  const value = isNow ? "now" : key;
  const plans = scheduledPlans();
  const inMonth = plans.filter(plan => planSchedule(plan) === value);
  const others = plans.filter(plan => planSchedule(plan) !== value);

  return `
    <div class="month-panel">
      <p class="month-panel-title">${monthLabel(key)}</p>

      <textarea class="month-note-input"
        placeholder="What would you like to study this month?"
        oninput="saveMonthNote('${key}', this.value)">${escapeHTML(monthNotes[key] || "")}</textarea>

      <p class="calendar-heading">Plans</p>

      ${inMonth.map(plan => `
        <p class="someday-plan">
          <span>${escapeHTML(plan.name)}</span>
          ${scheduleSelect(plan)}
        </p>
      `).join("") || `<p class="calendar-hint">No plans this month yet.</p>`}

      ${others.length ? `
        <select class="schedule-select add-to-month" onchange="schedulePlan(this.value, '${value}')">
          <option value="">+ Add a plan to ${isNow ? "this month" : MONTH_NAMES[Number(key.slice(5)) - 1]}</option>
          ${others.map(plan => `<option value="${plan.id}">${escapeHTML(plan.name)}</option>`).join("")}
        </select>
      ` : ""}
    </div>
  `;
}

function somedayList() {
  const someday = scheduledPlans().filter(plan => planSchedule(plan) === "someday");

  return `
    <p class="calendar-heading">Someday</p>
    ${someday.map(plan => `
      <p class="someday-plan">
        <span>${escapeHTML(plan.name)}</span>
        <span class="someday-actions">
          ${scheduleSelect(plan)}
          <button type="button" class="tiny-button" onclick="schedulePlan('${plan.id}', 'now')">Start now</button>
        </span>
      </p>
    `).join("") || `<p class="calendar-hint">Set a plan to "Someday" to save it for later without a date.</p>`}
  `;
}

renderStudyCalendar();

/* ==========================================
   YOUR JOURNEY: THE FINISHED BOOKCASE
========================================== */

const BOOKCASE_ROWS = 4;      // shelves stacked in each section
const MIN_SECTIONS = 3;       // sections side by side, even when empty

// Each shelf box gets a "steady random" look: about half have a
// decoration, some end with a few books lying flat, some are plain.
// It's random, but the same box always gets the same look.
function shelfLook(index) {
  const number = steadyNumber(`shelf box ${index} quiet`);
  const decorNames = Object.keys(SHELF_DECOR);

  const decor = number % 100 < 48
    ? decorNames[Math.floor(number / 100) % decorNames.length]
    : null;

  const flatStack = Math.floor(number / 7) % 100 < 40 ? 2 + (number % 2) : 0;

  return {
    room: decor ? 6 : 8,
    decor: decor,
    decorSide: Math.floor(number / 3) % 2 ? "start" : "end",
    flatStack: flatStack
  };
}

// Small drawings. Each one's bottom edge is the bottom of its box,
// and preserveAspectRatio "xMidYMax" keeps it sitting on the shelf.
const SHELF_DECOR = {
  snakePlant: `
    <svg class="shelf-decor decor-snake" viewBox="0 0 44 90" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <path class="leaf" d="M14 62 C10 44 12 24 16 8 C20 26 20 46 18 62 Z"/>
      <path class="leaf-light" d="M21 62 C19 40 21 18 24 2 C28 20 27 44 25 62 Z"/>
      <path class="leaf" d="M28 62 C28 46 30 30 34 18 C36 32 34 50 32 62 Z"/>
      <path class="leaf-light" d="M10 62 C6 52 4 42 6 32 C10 40 12 52 13 62 Z"/>
      <path class="pot-mustard" d="M7 60 H37 L34 90 H10 Z"/>
      <path class="pot-band" d="M7 60 H37 V65 H7 Z"/>
    </svg>`,
  bushPlant: `
    <svg class="shelf-decor decor-bush" viewBox="0 0 64 80" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <circle class="leaf" cx="32" cy="30" r="17"/>
      <circle class="leaf-light" cx="18" cy="38" r="11"/>
      <circle class="leaf-light" cx="46" cy="37" r="12"/>
      <circle class="leaf-light" cx="30" cy="16" r="10"/>
      <circle class="leaf" cx="42" cy="22" r="8"/>
      <circle class="leaf" cx="22" cy="24" r="7"/>
      <path class="trunk" d="M30 46 H34 V58 H30 Z"/>
      <path class="pot-cream" d="M18 58 H46 V74 Q46 80 40 80 H24 Q18 80 18 74 Z"/>
    </svg>`,
  ivyPlant: `
    <svg class="shelf-decor decor-ivy" viewBox="0 0 70 90" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <path class="vine" d="M22 56 C12 62 8 72 10 86"/>
      <path class="vine" d="M48 56 C58 62 62 72 60 84"/>
      <circle class="leaf" cx="10" cy="86" r="3.5"/>
      <circle class="leaf-light" cx="11" cy="76" r="3.5"/>
      <circle class="leaf" cx="15" cy="66" r="3.5"/>
      <circle class="leaf-light" cx="60" cy="84" r="3.5"/>
      <circle class="leaf" cx="60" cy="74" r="3.5"/>
      <circle class="leaf-light" cx="55" cy="64" r="3.5"/>
      <circle class="leaf" cx="24" cy="44" r="7"/>
      <circle class="leaf-light" cx="35" cy="38" r="8"/>
      <circle class="leaf" cx="46" cy="44" r="7"/>
      <circle class="leaf-light" cx="35" cy="50" r="6"/>
      <path class="pot-clay" d="M20 52 H50 L46 90 H24 Z"/>
      <path class="pot-rim" d="M18 50 H52 V56 H18 Z"/>
    </svg>`,
  bust: `
    <svg class="shelf-decor decor-bust" viewBox="0 0 50 90" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <ellipse cx="25" cy="22" rx="11" ry="13"/>
      <path d="M21 33 H29 L30 42 H20 Z"/>
      <path d="M6 64 C6 50 14 42 25 42 C36 42 44 50 44 64 Z"/>
      <path d="M17 64 H33 L35 76 H15 Z"/>
      <path d="M9 76 H41 V90 H9 Z"/>
      <path class="bust-line" d="M18 20 Q25 16 32 20"/>
    </svg>`,
  candle: `
    <svg class="shelf-decor decor-candle" viewBox="0 0 40 90" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <path class="flame" d="M20 30 C14 24 18 16 20 10 C22 16 26 24 20 30 Z"/>
      <path class="wick" d="M20 30 V35"/>
      <path class="wax" d="M13 35 H27 V76 H13 Z"/>
      <path class="holder" d="M5 76 H35 L31 84 H9 Z"/>
      <path class="holder" d="M14 84 H26 V90 H14 Z"/>
    </svg>`,
  candles: `
    <svg class="shelf-decor decor-candles" viewBox="0 0 64 90" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <path class="flame" d="M12 42 C8 37 11 32 12 28 C13 32 16 37 12 42 Z"/>
      <path class="wax" d="M7 45 H17 V86 H7 Z"/>
      <path class="flame" d="M32 24 C27 18 31 12 32 7 C33 12 37 18 32 24 Z"/>
      <path class="wax" d="M26 27 H38 V86 H26 Z"/>
      <path class="flame" d="M52 54 C48 49 51 44 52 40 C53 44 56 49 52 54 Z"/>
      <path class="wax" d="M47 57 H57 V86 H47 Z"/>
      <path class="wick" d="M12 42 V45 M32 24 V27 M52 54 V57"/>
      <path class="holder" d="M2 86 H62 V90 H2 Z"/>
    </svg>`
};

let journeyItems = [];

// Turns an id into a steady "random" number, so a book keeps
// the same color and size every time the page loads.
function steadyNumber(text) {
  let number = 0;
  for (const letter of String(text)) {
    number = (number * 31 + letter.charCodeAt(0)) % 100000;
  }
  return number;
}

function finishedJourneyItems() {
  const plans = readingPlans
    .filter(plan => plan.status === "completed")
       .map(plan => ({
      type: plan.kind === "study" ? "study" : "plan",
      range: plan.kind === "study" ? studyRange(plan) : "",
      notes: plan.description,
      id: plan.id,
      title: plan.name,
      started: plan.startDate,
      finished: plan.completionDate,
     books: plan.completedBooks,
      reflections: plan.reflections,
      order: plan.completedAt || plan.completionDate || ""
    }));

  const topics = roadmapTopics
    .filter(topic => topic.done)
    .map(topic => ({
      type: "topic",
      id: topic.id,
      title: topic.title,
       finished: topic.doneAt ? new Date(topic.doneAt).toLocaleDateString("en-CA") : "",
      notes: topic.notes,
      order: topic.doneAt || ""
    }));

     const books = bookshelf
    .filter(book => book.read)
    .map(book => ({
      type: "book",
      id: book.id,
      title: book.title,
      author: book.author,
      color: book.color,
      finished: book.readAt ? new Date(book.readAt).toLocaleDateString("en-CA") : "",
      order: book.readAt || ""
    }));

  // In the order you finished them, so each new one goes on the end.
  return [...plans, ...topics, ...books].sort((a, b) => a.order.localeCompare(b.order));
}

function renderJourneyBookcase() {
  const bookcase = document.getElementById("journeyBookcase");

  if (!bookcase) return;

  journeyItems = finishedJourneyItems();

  let place = 0;
  let previousColor = null;
  let shelfIndex = 0;
  const shelves = [];

  // One book's HTML. "flat" books lie on their side in a small stack.
  function bookHTML(item, itemPlace, flat) {
    const number = steadyNumber(item.id);

    // Pick a color, but never the same as the book beside it.
    let color = BOOK_COLORS[number % BOOK_COLORS.length];
    if (color === previousColor) {
      color = BOOK_COLORS[(number + 1) % BOOK_COLORS.length];
    }

    // Books from your to-read stack keep the color they had there.
    if (item.color) color = item.color;
    previousColor = color;

    const size = flat
      ? `width: ${62 + (number % 18)}px;`
      : `height: ${74 + (number % 22)}%; width: ${24 + (number % 4) * 3}px;`;

    return `
      <button type="button"
         class="shelf-book ${flat ? "is-flat" : ""} ${item.type === "topic" ? "is-topic" : ""} ${item.type === "study" ? "is-study" : ""}"
        style="background: ${color}; ${size}"
        onclick="showJourneyBook(${itemPlace}, this)"
        aria-label="${escapeHTML(item.title)}">
        <span class="shelf-book-title">${escapeHTML(item.title)}</span>
      </button>
    `;
  }

  // Keep adding shelves until every book has a place, then fill out
  // whole sections so the bookcase stays rectangular.
  while (place < journeyItems.length || shelves.length < MIN_SECTIONS * BOOKCASE_ROWS || shelves.length % BOOKCASE_ROWS) {
    const look = shelfLook(shelfIndex);
    const onShelf = journeyItems.slice(place, place + look.room);

    const flatCount = look.flatStack ? Math.min(look.flatStack, Math.max(onShelf.length - 2, 0)) : 0;
    const standing = onShelf.slice(0, onShelf.length - flatCount);
    const lying = onShelf.slice(onShelf.length - flatCount);

    const standingHTML = standing.map((item, index) => bookHTML(item, place + index, false)).join("");
    const lyingHTML = lying.length
      ? `<span class="flat-stack">${lying.map((item, index) =>
          bookHTML(item, place + standing.length + index, true)).join("")}</span>`
      : "";

        let decor = look.decor ? SHELF_DECOR[look.decor] : "";

    // The very first decoration (top of section 1) opens the bookcase manager.
    if (shelfIndex === 0 && decor) {
      decor = decor
        .replace('class="shelf-decor', 'class="shelf-decor is-manager')
        .replace('aria-hidden="true"',
          'role="button" tabindex="0" aria-label="Manage your bookcase" onclick="toggleShelfManager()"');
    }

    shelves.push(`
      <div class="bookcase-shelf">
        ${look.decorSide === "start" ? decor : ""}
        ${standingHTML}
        ${lyingHTML}
        ${look.decorSide === "end" ? `<span class="decor-spacer"></span>${decor}` : ""}
      </div>
    `);

    place += onShelf.length;
    shelfIndex++;
  }

  const sections = shelves.length / BOOKCASE_ROWS;

  bookcase.style.gridTemplateColumns = `repeat(${sections}, minmax(var(--bookcase-section), 1fr))`;
  bookcase.innerHTML = shelves.join("");

  document.getElementById("bookcasePopup").hidden = true;
}

// How long between two dates, in plain words.
function timeBetween(startText, endText) {
  if (!startText || !endText) return "";

  const days = Math.round((new Date(`${endText}T00:00`) - new Date(`${startText}T00:00`)) / 86400000);

  if (days < 1) return "in one day";
  if (days < 60) return `in ${days} days`;

  const months = Math.round(days / 30.4);
  return months < 24 ? `in about ${months} months` : `in about ${Math.round(months / 12)} years`;
}

function showJourneyBook(place, button) {
  const item = journeyItems[place];
  const popup = document.getElementById("bookcasePopup");
  const area = document.getElementById("bookcaseArea");

  if (!item || !popup) return;

  // Tapping the same book again closes it.
  if (!popup.hidden && popup.dataset.place == place) {
    popup.hidden = true;
    return;
  }

  popup.dataset.place = place;

    popup.innerHTML = item.type === "study" ? `
    <p class="roadmap-popup-title">${escapeHTML(item.title)}</p>
    <p class="bookcase-dates">
      Started ${formatPlanDate(item.started)}<br>
      Finished ${formatPlanDate(item.finished)} ${timeBetween(item.started, item.finished)}
    </p>
    <p class="bookcase-label">Studied</p>
    <p class="bookcase-books">${item.range}</p>
    ${item.reflections ? `
      <p class="bookcase-label">Reflections</p>
      <p class="bookcase-reflection">${escapeHTML(item.reflections)}</p>
    ` : ""}
  ` : item.type === "plan" ? `
    <p class="roadmap-popup-title">${escapeHTML(item.title)}</p>
    <p class="bookcase-dates">
      Started ${formatPlanDate(item.started)}<br>
      Finished ${formatPlanDate(item.finished)} ${timeBetween(item.started, item.finished)}
    </p>
    <p class="bookcase-label">Books read</p>
    <p class="bookcase-books">${item.books.map(escapeHTML).join(" · ")}</p>
    ${item.reflections ? `
      <p class="bookcase-label">Reflections</p>
      <p class="bookcase-reflection">${escapeHTML(item.reflections)}</p>
    ` : ""}
    ` : item.type === "book" ? `
    <p class="roadmap-popup-title">${escapeHTML(item.title)}</p>
    ${item.author ? `<p class="bookcase-books">by ${escapeHTML(item.author)}</p>` : ""}
    <p class="bookcase-dates">Finished reading ${formatPlanDate(item.finished)}</p>
  ` : `
    <p class="roadmap-popup-title">${escapeHTML(item.title)}</p>
    <p class="bookcase-dates">Topic finished ${formatPlanDate(item.finished)}</p>
    ${item.notes ? `<p class="bookcase-reflection">${escapeHTML(item.notes)}</p>` : ""}
  `;

  popup.hidden = false;

  // Place it just above the book, kept inside the bookcase area.
  const areaBox = area.getBoundingClientRect();
  const bookBox = button.getBoundingClientRect();
  const half = popup.offsetWidth / 2;
  const middle = bookBox.left + bookBox.width / 2 - areaBox.left;

  popup.style.left = `${Math.min(Math.max(middle, half), areaBox.width - half)}px`;

  // Open above the book, or below it if there isn't room above.
  const roomAbove = bookBox.top - areaBox.top;
  const opensDown = roomAbove < popup.offsetHeight + 10;

  popup.classList.toggle("opens-down", opensDown);
  popup.style.top = `${opensDown ? bookBox.bottom - areaBox.top : roomAbove}px`;
}

renderJourneyBookcase();

/* ==========================================
   STUDY: STUDIES (A RANGE OF CHAPTERS)
========================================== */

// Fills a chapter menu with 1..N for the chosen book.
function fillChapterMenu(bookMenu, chapterMenu) {
  const book = bibleBooks.find(item => item.name === bookMenu.value);

  chapterMenu.innerHTML = `<option value="">Ch.</option>` + (book
    ? Array.from({ length: book.chapters }, (_, index) =>
        `<option value="${index + 1}">${index + 1}</option>`).join("")
    : "");
}

function setUpStudyForm() {
  const startBook = document.getElementById("studyStartBook");
  const endBook = document.getElementById("studyEndBook");

  if (!startBook || !endBook) return;

  const bookOptions = `<option value="">Book</option>` +
    bibleBooks.map(book => `<option value="${book.name}">${book.name}</option>`).join("");

  startBook.innerHTML = bookOptions;
  endBook.innerHTML = bookOptions;

  const startChapter = document.getElementById("studyStartChapter");
  const endChapter = document.getElementById("studyEndChapter");

  fillChapterMenu(startBook, startChapter);
  fillChapterMenu(endBook, endChapter);

  startBook.addEventListener("change", () => {
    fillChapterMenu(startBook, startChapter);

    // Most studies stay in one book, so start the end there too.
    if (!endBook.value) {
      endBook.value = startBook.value;
      fillChapterMenu(endBook, endChapter);
    }
  });

  endBook.addEventListener("change", () => fillChapterMenu(endBook, endChapter));

  document.getElementById("studyStartDate").value = new Date().toLocaleDateString("en-CA");
}

function toggleCreateStudyForm() {
  const area = document.getElementById("createStudyArea");

  area.hidden = !area.hidden;
  document.getElementById("createPlanArea").hidden = true;

  if (!area.hidden) {
    area.scrollIntoView({ behavior: "smooth", block: "start" });
    document.getElementById("studyName").focus();
  }
}

// Every chapter from the start to the end, like "Matthew 5", "Matthew 6"...
function chaptersBetween(start, end) {
  const names = bibleBooks.map(book => book.name);
  const chapters = [];

  for (let bookIndex = names.indexOf(start.book); bookIndex <= names.indexOf(end.book); bookIndex++) {
    const book = bibleBooks[bookIndex];
    const first = bookIndex === names.indexOf(start.book) ? start.chapter : 1;
    const last = bookIndex === names.indexOf(end.book) ? end.chapter : book.chapters;

    for (let chapter = first; chapter <= last; chapter++) {
      chapters.push(`${book.name} ${chapter}`);
    }
  }

  return chapters;
}

// "Matthew 5:1 – 7:29" or "Ruth 1:1 – Esther 10:3"
function studyRange(study) {
  const { start, end } = study;
  const endText = start.book === end.book
    ? `${end.chapter}:${end.verse}`
    : `${end.book} ${end.chapter}:${end.verse}`;

  return `${start.book} ${start.chapter}:${start.verse} – ${endText}`;
}

function saveStudy(event) {
  event.preventDefault();

  const start = {
    book: document.getElementById("studyStartBook").value,
    chapter: Number(document.getElementById("studyStartChapter").value),
    verse: Number(document.getElementById("studyStartVerse").value)
  };

  const end = {
    book: document.getElementById("studyEndBook").value,
    chapter: Number(document.getElementById("studyEndChapter").value),
    verse: Number(document.getElementById("studyEndVerse").value)
  };

  // Make sure the end comes after the start.
  const names = bibleBooks.map(book => book.name);
  const startSpot = [names.indexOf(start.book), start.chapter, start.verse];
  const endSpot = [names.indexOf(end.book), end.chapter, end.verse];
  const endIsBefore = endSpot[0] < startSpot[0] ||
    (endSpot[0] === startSpot[0] && (endSpot[1] < startSpot[1] ||
    (endSpot[1] === startSpot[1] && endSpot[2] < startSpot[2])));

  if (endIsBefore) {
    alert("The end of the study needs to come after the beginning.");
    return;
  }

  readingPlans.push({
    id: crypto.randomUUID(),
    kind: "study",
    name: document.getElementById("studyName").value.trim(),
    description: document.getElementById("studyNotes").value.trim(),
    startDate: document.getElementById("studyStartDate").value,
    start: start,
    end: end,
    chapters: chaptersBetween(start, end),
    place: null,
    selectedBooks: [],
    completedBooks: [],
    completionDate: null,
    reflections: "",
    status: "active"
  });

  saveJournalData();

  document.getElementById("studyForm").reset();
  setUpStudyForm();
  document.getElementById("createStudyArea").hidden = true;

  renderReadingPlans();
}

// Turns a spot into something that can be compared: [book, chapter, verse].
function studySpot(spot) {
  const names = bibleBooks.map(book => book.name);
  return [names.indexOf(spot.book), Number(spot.chapter), Number(spot.verse)];
}

// True if spot "a" is the same as or after spot "b".
function isAtOrAfter(a, b) {
  const [aBook, aChapter, aVerse] = studySpot(a);
  const [bBook, bChapter, bVerse] = studySpot(b);

  if (aBook !== bBook) return aBook > bBook;
  if (aChapter !== bChapter) return aChapter > bChapter;
  return aVerse >= bVerse;
}

// How many whole chapters are behind you.
function chaptersPassed(study) {
  if (study.status === "completed") return study.chapters.length;
  if (!study.place) return 0;

  const index = study.chapters.indexOf(`${study.place.book} ${study.place.chapter}`);
  return Math.max(index, 0);
}

function placeText(spot) {
  return `${spot.book} ${spot.chapter}:${spot.verse}`;
}

function createStudyCard(study) {
  const total = study.chapters.length;
  const done = chaptersPassed(study);
  const percent = total ? Math.round((done / total) * 100) : 0;

  const footer = study.status === "completed"
    ? `Finished ${formatPlanDate(study.completionDate)}`
    : study.place
      ? `You're at <strong>${placeText(study.place)}</strong>`
      : `Begins at <strong>${placeText(study.start)}</strong>`;

        const check = study.status === "completed" ? "" : `
    <button type="button" class="next-check" aria-label="Mark this chapter read"
      onclick="event.stopPropagation(); markStudyNextRead('${study.id}')">✓</button>`;

  return `
    <div class="plan-card is-study ${study.pinned ? "is-pinned" : "is-compact"}"
      role="button" tabindex="0"
      onclick="openReadingPlan('${study.id}')">

      <button type="button" class="plan-card-ribbon"
        title="${study.pinned ? "Unpin" : "Pin to the top"}"
        aria-label="${study.pinned ? "Unpin" : "Pin to the top"}"
        onclick="event.stopPropagation(); togglePinned('${study.id}')"></button>

      <span class="plan-card-name">${escapeHTML(study.name)}</span>
      <span class="plan-card-description">${studyRange(study)}</span>

      <span class="plan-card-track">
        <span class="plan-card-fill" style="width: ${percent}%"></span>
      </span>

      <span class="plan-card-meta">
        <span>${done} of ${total} chapters</span>
        <span>${percent}%</span>
      </span>

        <span class="plan-card-next">${footer}${check}</span>
    </div>
  `;
}

function openStudy(study) {
  const planDetail = document.getElementById("planDetail");
  const here = study.place || study.start;

  document.getElementById("studyOverview").hidden = true;
  planDetail.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });

  // Only the books inside this study.
  const books = [...new Set(study.chapters.map(chapter => chapter.replace(/ \d+$/, "")))];

  planDetail.innerHTML = `
    <div class="journey-card is-study-detail">

            <div class="plan-detail-top">
        <button type="button" class="tiny-button plan-delete-button"
          onclick="deleteStudy('${study.id}')">
          Delete
        </button>

                <button type="button" class="tiny-button plan-edit-button"
          onclick="editPlanDetails('${study.id}')">
          Edit
        </button>

        <button type="button" class="section-button" onclick="renderReadingPlans()">
          Back
        </button>
      </div>

      <div class="journey-intro">
                <input type="text" class="plan-title-input" id="planTitleInput" aria-label="Name"
          oninput="savePlanText('${study.id}', 'name', this.value)"
          onblur="restorePlanName('${study.id}', this)">
        <p>${studyRange(study)}</p>
                <textarea class="plan-notes-input" id="planNotesInput" rows="1" aria-label="Notes"
          placeholder="Add notes"
          oninput="savePlanText('${study.id}', 'description', this.value)"></textarea>
        <p>Started: ${formatPlanDate(study.startDate)}</p>
        ${study.completionDate ? `<p>Completed: ${formatPlanDate(study.completionDate)}</p>` : ""}
        <p>${chaptersPassed(study)} of ${study.chapters.length} chapters behind you</p>
      </div>

      <form class="study-place" onsubmit="saveStudyPlace(event, '${study.id}')">
        <p class="study-form-label">${study.status === "completed" ? "Finished at" : "You're at"}</p>

        <div class="study-range-row">
          <select id="placeBook" aria-label="Book" onchange="fillPlaceChapters('${study.id}')">
            ${books.map(book => `<option ${book === here.book ? "selected" : ""}>${book}</option>`).join("")}
          </select>
          <select id="placeChapter" aria-label="Chapter"></select>
          <input type="number" id="placeVerse" aria-label="Verse" min="1" value="${here.verse}" required>
        </div>

        <div class="study-form-buttons">
          <button type="button" class="tiny-button" onclick="nextStudyChapter('${study.id}')">Next chapter</button>
          <button type="button" class="tiny-button" onclick="finishStudy('${study.id}')">Finished</button>
          <button type="submit" class="tiny-button tiny-button-solid">Save my place</button>
        </div>
      </form>

      <div class="plan-reflections">
        <h3>Reflections</h3>
        <p>Record your thoughts, observations, and reflections from this study.</p>
        <textarea id="planReflections" placeholder="Write your reflections here..."
          oninput="savePlanReflections('${study.id}', this.value)"></textarea>
      </div>

      
    </div>
  `;

  fillPlaceChapters(study.id, here.chapter);
  document.getElementById("planReflections").value = study.reflections || "";
    fillPlanText(study);
}

// The chapter menu only lists chapters of this book that are in the study.
function fillPlaceChapters(studyId, selectedChapter) {
  const study = readingPlans.find(item => item.id === studyId);
  const book = document.getElementById("placeBook").value;

  const chapters = study.chapters
    .filter(chapter => chapter.replace(/ \d+$/, "") === book)
    .map(chapter => Number(chapter.match(/\d+$/)[0]));

  document.getElementById("placeChapter").innerHTML = chapters
    .map(chapter => `<option value="${chapter}" ${chapter === Number(selectedChapter) ? "selected" : ""}>${chapter}</option>`)
    .join("");
}

// Saves your place. "stay" keeps the study open (for Next chapter);
// otherwise you go back to the Study page.
function setStudyPlace(study, place, stay) {
  study.place = place;

  // Reaching the end finishes the study and puts it on your bookcase.
  if (isAtOrAfter(place, study.end)) {
    study.place = { ...study.end };
    study.status = "completed";
    study.completionDate = study.completionDate || new Date().toLocaleDateString("en-CA");
    study.completedAt = study.completedAt || new Date().toISOString();
  } else {
    study.status = "active";
    study.completionDate = null;
    study.completedAt = null;
  }

    saveJournalData();

  if (study.status === "completed") {
    alert(`"${study.name}" is finished! It's on your bookcase on the Home page.`);
    renderReadingPlans();
  } else if (stay) {
    openStudy(study);
  } else {
    renderReadingPlans();
  }
}

function saveStudyPlace(event, studyId) {
  event.preventDefault();

  const study = readingPlans.find(item => item.id === studyId);

  if (!study) return;

  setStudyPlace(study, {
    book: document.getElementById("placeBook").value,
    chapter: Number(document.getElementById("placeChapter").value),
    verse: Number(document.getElementById("placeVerse").value)
  });
}

// Jumps to verse 1 of the next chapter in the study.
function nextStudyChapter(studyId) {
  const study = readingPlans.find(item => item.id === studyId);
  const here = study.place || study.start;
  const index = study.chapters.indexOf(`${here.book} ${here.chapter}`);
  const next = study.chapters[index + 1];

  if (!next) {
    finishStudy(studyId);
    return;
  }

  setStudyPlace(study, {
    book: next.replace(/ \d+$/, ""),
    chapter: Number(next.match(/\d+$/)[0]),
    verse: 1
  }, true);
}

function finishStudy(studyId) {
  const study = readingPlans.find(item => item.id === studyId);

    if (!study || !confirm(`Mark "${study.name}" as finished?`)) return;

  setStudyPlace(study, { ...study.end });
}

function deleteStudy(studyId) {
  const study = readingPlans.find(item => item.id === studyId);

  if (!study || !confirm(`Delete the study "${study.name}"?`)) return;

  readingPlans = readingPlans.filter(item => item.id !== studyId);
  saveJournalData();
  renderReadingPlans();
}

setUpStudyForm();

/* ==========================================
   STUDY: DELETE A READING PLAN
========================================== */

function deleteReadingPlan(planId) {
  const plan = readingPlans.find(item => item.id === planId);

  if (!plan || !confirm(`Delete the reading plan "${plan.name}"? This can't be undone.`)) return;

  readingPlans = readingPlans.filter(item => item.id !== planId);

  saveJournalData();
  updateReadingStats();
  renderReadingPlans();
}

/* ==========================================
   MEMORY PAGE: PRACTICE
========================================== */

let memorySelectedId = null;
let memoryMode = "type";       // "type", "blanks", or "order"
let memoryPart = -1;           // -1 = whole passage, 0+ = one part
let memoryHints = false;       // first letters shown while typing
let blankSpots = [];           // which words are blanks right now
let orderPieces = [];          // the shuffled phrases
let orderPicked = [];          // phrases tapped into the answer, in order
let memoryChecked = false;
let breakEditing = false;      // tapping words to mark your own breaks

// Passages being memorized first (3s, then 2s, then 1s), then memorized ones.
function memoryPassages() {
  const active = memorizationLog
    .filter(passage => passage.status !== "completed")
    .sort((a, b) => Number(getRatingValue(b)) - Number(getRatingValue(a)));

  const memorized = memorizationLog.filter(passage => passage.status === "completed");

  return [...active, ...memorized];
}

function passageReference(passage) {
  return `${passage.book} ${passage.chapter}:${passage.startVerse}` +
    (passage.endVerse ? `-${passage.endVerse}` : "");
}

// Average of every practice score, or null if never practiced.
function passageAccuracy(passage) {
  const history = passage.practiceHistory || [];
  if (!history.length) return null;
  return Math.round(history.reduce((total, item) => total + item.score, 0) / history.length);
}

function wordsOf(text) {
  return text.trim().split(/\s+/).filter(Boolean);
}

// Lowercase, no punctuation, so "Shepherd;" matches "shepherd".
function plainWord(word) {
  return word.toLowerCase().replace(/[^a-z0-9']/g, "");
}

// Long passages are split into parts at the ends of sentences.
// Each part of a long passage, with its chip label: [{ label, text }]
// How it splits is saved on the passage: by sentences (the default),
// by verse numbers in the text, or at breaks you mark yourself.
function passagePieces(passage) {
  if (passage.split === "verses") return verseParts(passage);
  if (passage.split === "mine") return myParts(passage);

  return sentenceParts(passage).map((text, index) => ({ label: `Part ${index + 1}`, text: text }));
}

// Other code only needs the words of each part.
function passageParts(passage) {
  return passagePieces(passage).map(piece => piece.text);
}

// About 35 words per part, always ending at the end of a sentence.
function sentenceParts(passage) {
  const words = wordsOf(passage.text);
  if (words.length <= 40) return [];

  const sentences = passage.text.trim().split(/(?<=[.;:!?])\s+/);
  const parts = [];
  let current = "";

  sentences.forEach(sentence => {
    if (current && wordsOf(current + " " + sentence).length > 35) {
      parts.push(current);
      current = sentence;
    } else {
      current = current ? `${current} ${sentence}` : sentence;
    }
  });

  if (current) parts.push(current);
  return parts.length > 1 ? parts : [];
}

// One part per verse, found by the verse numbers in your saved text
// ("4 Love is patient... 5 It does not..."). A number only counts if it's
// the next verse, so "the 12 tribes" doesn't start a new part.
function verseParts(passage) {
  let expected = Number(passage.startVerse);
  const parts = [];

  wordsOf(passage.text).forEach(word => {
    const number = word.match(/^(\d+)(.*)$/);

    if (number && Number(number[1]) === expected) {
      parts.push({ label: `v${expected}`, words: number[2] ? [number[2]] : [] });
      expected++;
    } else if (parts.length) {
      parts[parts.length - 1].words.push(word);
    } else {
      parts.push({ label: `v${expected}`, words: [word] });
      expected++;
    }
  });

  const found = parts
    .filter(part => part.words.length)
    .map(part => ({ label: part.label, text: part.words.join(" ") }));

  return found.length > 1 ? found : [];
}

// Splits at the words you tapped. Each break is a word's position.
function myParts(passage) {
  const words = wordsOf(passage.text);
  const breaks = (passage.breaks || []).filter(spot => spot > 0 && spot < words.length);
  const starts = [0, ...breaks];

  if (!breaks.length) return [];

  return starts.map((start, index) => ({
    label: `Part ${index + 1}`,
    text: words.slice(start, starts[index + 1] ?? words.length).join(" ")
  }));
}

// Practice is saved with how the passage was split, so a part's score
// only counts for that same part.
function splitKey(passage) {
  const split = passage.split || "sentences";
  return split === "mine" ? `mine:${(passage.breaks || []).join(",")}` : split;
}

// Average score for one part, or null if you haven't practiced it.
function partAccuracy(passage, partIndex) {
  const key = splitKey(passage);
  const scores = (passage.practiceHistory || [])
    .filter(item => item.part === partIndex && (item.split || "sentences") === key)
    .map(item => item.score);

  return scores.length
    ? Math.round(scores.reduce((total, score) => total + score, 0) / scores.length)
    : null;
}

function setPassageSplit(passageId, split) {
  const passage = memorizationLog.find(item => item.id === passageId);

  if (!passage) return;

  passage.split = split;
  memoryPart = -1;

  // Picking "My own breaks" with none marked yet opens the word picker.
  breakEditing = split === "mine" && !(passage.breaks || []).length;

  saveJournalData();
  resetPractice();
  renderPracticeCard();
}

function toggleBreakEditor() {
  breakEditing = !breakEditing;
  resetPractice();
  renderPracticeCard();
}

// Tap a word to start a new part there; tap it again to remove the break.
function toggleBreak(passageId, wordIndex) {
  const passage = memorizationLog.find(item => item.id === passageId);

  if (!passage) return;

  const breaks = passage.breaks || [];

  passage.breaks = breaks.includes(wordIndex)
    ? breaks.filter(spot => spot !== wordIndex)
    : [...breaks, wordIndex].sort((a, b) => a - b);

  memoryPart = -1;
  saveJournalData();
  renderPracticeCard();
}

function renderBreakEditor(passage) {
  const breaks = passage.breaks || [];

  document.getElementById("practiceBody").innerHTML = `
    <p class="practice-sub break-help">Tap the word where a new part should begin. Tap it again to take the break away.</p>
    <p class="break-words">
      ${wordsOf(passage.text).map((word, index) => `
        <button type="button" class="break-word ${breaks.includes(index) ? "is-break" : ""}"
          ${index === 0 ? "disabled" : ""}
          onclick="toggleBreak('${passage.id}', ${index})">${escapeHTML(word)}</button>
      `).join("")}
    </p>
  `;
}

function practiceText(passage) {
  const parts = passageParts(passage);
  return memoryPart >= 0 && parts[memoryPart] ? parts[memoryPart] : passage.text;
}

function renderMemoryPage() {
  const strip = document.getElementById("memoryStrip");
  const card = document.getElementById("practiceCard");

  if (!strip || !card) return;

  const passages = memoryPassages();

  if (!passages.length) {
    strip.innerHTML = "";
    card.innerHTML = `
      <p class="practice-empty">
        Save a passage in <strong>Record Scripture</strong> on the Home page, and you can practice it here.
      </p>`;
    return;
  }

  if (!passages.some(passage => passage.id === memorySelectedId)) {
    memorySelectedId = passages[0].id;
  }

  strip.innerHTML = passages.map(passage => {
    const accuracy = passageAccuracy(passage);
    const memorized = passage.status === "completed";

    return `
      <button type="button"
        class="memory-tile ${passage.id === memorySelectedId ? "is-selected" : ""}"
        onclick="selectMemoryPassage('${passage.id}')">
        <span class="memory-tile-flower ${memorized ? "is-memorized" : ""}">❀</span>
        <span class="memory-tile-ref">${passageReference(passage)}</span>
        <span class="memory-tile-meta">${memorized ? "Memorized" : `Rating ${getRatingValue(passage)}`}</span>
        <span class="memory-ring" style="--accuracy: ${accuracy ?? 0}">
          <span>${accuracy === null ? "–" : `${accuracy}%`}</span>
        </span>
      </button>
    `;
  }).join("");

  renderPracticeCard();
}

function selectMemoryPassage(passageId) {
  memorySelectedId = passageId;
  memoryPart = -1;
    breakEditing = false;
  resetPractice();
  renderMemoryPage();
}

function setMemoryMode(mode) {
  memoryMode = mode;
  resetPractice();
  renderPracticeCard();
}

function setMemoryPart(part) {
  memoryPart = part;
  resetPractice();
  renderPracticeCard();
}

function resetPractice() {
  memoryChecked = false;
  blankSpots = [];
  orderPieces = [];
  orderPicked = [];
}

function renderPracticeCard() {
  const card = document.getElementById("practiceCard");
  const passage = memorizationLog.find(item => item.id === memorySelectedId);

  if (!card || !passage) return;

  const pieces = passagePieces(passage);
  const split = passage.split || "sentences";
  const hasVerseNumbers = verseParts(passage).length > 1;

  // Short passages don't need parts.
  const showParts = wordsOf(passage.text).length > 20;

  // Only mark breaks while "My own breaks" is the choice.
  if (split !== "mine") breakEditing = false;

  const accuracy = passageAccuracy(passage);
  const tries = (passage.practiceHistory || []).length;

  const modes = [
    { key: "type", label: "Type it" },
    { key: "blanks", label: "Fill the blanks" },
    { key: "order", label: "Put it in order" }
  ];

  card.innerHTML = `
    <div class="practice-head">
      <div>
        <p class="practice-ref">${passageReference(passage)}</p>
        <p class="practice-sub">${escapeHTML(passage.translation)} · ${tries ? `${accuracy}% accuracy over ${tries} ${tries === 1 ? "try" : "tries"}` : "Not practiced yet"}</p>
      </div>
      <span class="practice-flower ${passage.status === "completed" ? "is-memorized" : ""}">❀</span>
    </div>

    ${showParts ? `
      <div class="practice-parts">
        <button type="button" class="part-chip ${memoryPart === -1 ? "is-on" : ""}" onclick="setMemoryPart(-1)">Whole passage</button>
        ${pieces.map((piece, index) => {
          const partScore = partAccuracy(passage, index);
          const learned = partScore !== null && partScore >= 90;

          return `
            <button type="button" class="part-chip ${memoryPart === index ? "is-on" : ""} ${learned ? "is-learned" : ""}"
              onclick="setMemoryPart(${index})">
              ${learned ? `<span class="part-flower">❀</span>` : ""}${piece.label}${partScore === null ? "" : ` · ${partScore}%`}
            </button>
          `;
        }).join("")}

        <select class="split-select" aria-label="How to split this passage" onchange="setPassageSplit('${passage.id}', this.value)">
          <option value="sentences" ${split === "sentences" ? "selected" : ""}>Split by sentences</option>
          <option value="verses" ${split === "verses" ? "selected" : ""} ${hasVerseNumbers ? "" : "disabled"}>
            Split by verses${hasVerseNumbers ? "" : " (no verse numbers in text)"}
          </option>
          <option value="mine" ${split === "mine" ? "selected" : ""}>My own breaks</option>
        </select>

        ${split === "mine" ? `
          <button type="button" class="tiny-button" onclick="toggleBreakEditor()">${breakEditing ? "Done" : "Edit breaks"}</button>
        ` : ""}
      </div>
    ` : ""}

    ${breakEditing ? "" : `
      <div class="practice-modes" role="tablist">
        ${modes.map(mode => `
          <button type="button" role="tab" class="mode-tab ${memoryMode === mode.key ? "is-on" : ""}"
            aria-selected="${memoryMode === mode.key}" onclick="setMemoryMode('${mode.key}')">${mode.label}</button>
        `).join("")}
      </div>
    `}

    <div class="practice-body" id="practiceBody"></div>
  `;

  if (breakEditing) {
    renderBreakEditor(passage);
    return;
  }

  if (memoryMode === "type") renderTypePractice(passage);
  if (memoryMode === "blanks") renderBlankPractice(passage);
  if (memoryMode === "order") renderOrderPractice(passage);
}

function recordPractice(passage, score) {
  if (!passage.practiceHistory) passage.practiceHistory = [];

  passage.practiceHistory.push({
    date: new Date().toISOString(),
    mode: memoryMode,
    part: memoryPart,
    split: splitKey(passage),
    score: score
  });

  saveJournalData();
}

function scoreLine(score) {
  const note = score === 100 ? "Perfect!" : score >= 80 ? "So close." : score >= 50 ? "Getting there." : "Keep at it.";
  return `<p class="practice-score"><strong>${score}%</strong> ${note}</p>`;
}


/* ---------- Type it ---------- */

function renderTypePractice(passage) {
  const body = document.getElementById("practiceBody");
  const text = practiceText(passage);

  // "The Lord is my shepherd;" becomes "T L i m s;"
  const firstLetters = wordsOf(text)
    .map(word => word.replace(/^([^A-Za-z0-9]*)([A-Za-z0-9])[A-Za-z0-9']*/, "$1$2"))
    .join(" ");

  body.innerHTML = `
    <label class="hint-toggle">
      <input type="checkbox" ${memoryHints ? "checked" : ""} onchange="memoryHints = this.checked; renderPracticeCard()">
      Show first letters
    </label>

    ${memoryHints ? `<p class="first-letters">${escapeHTML(firstLetters)}</p>` : ""}

    <textarea id="typeAnswer" class="practice-input" placeholder="Type the passage from memory..."></textarea>

    <div class="practice-buttons">
      <button type="button" class="tiny-button" onclick="renderPracticeCard()">Clear</button>
      <button type="button" class="tiny-button tiny-button-memory" onclick="checkTyped()">Check</button>
    </div>

    <div id="practiceResult"></div>
  `;
}

function checkTyped() {
  const passage = memorizationLog.find(item => item.id === memorySelectedId);
  const target = wordsOf(practiceText(passage));
  const typed = wordsOf(document.getElementById("typeAnswer").value);

  // Line up the two word lists to find which passage words you got.
  const a = target.map(plainWord);
  const b = typed.map(plainWord);
  const table = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));

  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      table[i][j] = a[i] === b[j] ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1]);
    }
  }

  const got = new Set();
  const extra = [];
  let i = 0;
  let j = 0;

  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { got.add(i); i++; j++; }
    else if (table[i + 1][j] >= table[i][j + 1]) i++;
    else { extra.push(typed[j]); j++; }
  }
  while (j < b.length) extra.push(typed[j++]);

  const score = Math.round((got.size / target.length) * 100);
  recordPractice(passage, score);

  document.getElementById("practiceResult").innerHTML = `
    ${scoreLine(score)}
    <p class="checked-text">
      ${target.map((word, index) =>
        `<span class="${got.has(index) ? "word-ok" : "word-miss"}">${escapeHTML(word)}</span>`).join(" ")}
    </p>
    ${extra.length ? `<p class="practice-note">Extra or misspelled: ${extra.map(escapeHTML).join(", ")}</p>` : ""}
  `;

  refreshMemoryStrip();
}


/* ---------- Fill the blanks ---------- */

function renderBlankPractice(passage) {
  const body = document.getElementById("practiceBody");
  const words = wordsOf(practiceText(passage));

  // More blanks as your accuracy grows: from 20% up to 70% of the words.
  if (!blankSpots.length) {
    const accuracy = (passageAccuracy(passage) ?? 0) / 100;
    const howMany = Math.max(1, Math.round(words.length * (0.2 + 0.5 * accuracy)));
    const choices = words.map((word, index) => index).filter(index => plainWord(words[index]));

    blankSpots = choices.sort(() => Math.random() - 0.5).slice(0, howMany).sort((x, y) => x - y);
  }

  body.innerHTML = `
    <p class="practice-note">${blankSpots.length} of ${words.length} words are hidden.</p>

    <p class="blank-text">
      ${words.map((word, index) => blankSpots.includes(index)
        ? `<input type="text" class="blank" data-index="${index}" aria-label="Missing word"
             style="width: ${Math.max(3, plainWord(word).length) + 1}ch" autocomplete="off">`
        : `<span>${escapeHTML(word)}</span>`).join(" ")}
    </p>

    <div class="practice-buttons">
      <button type="button" class="tiny-button" onclick="blankSpots = []; renderPracticeCard()">New blanks</button>
      <button type="button" class="tiny-button tiny-button-memory" onclick="checkBlanks()">Check</button>
    </div>

    <div id="practiceResult"></div>
  `;
}

function checkBlanks() {
  const passage = memorizationLog.find(item => item.id === memorySelectedId);
  const words = wordsOf(practiceText(passage));
  const inputs = [...document.querySelectorAll(".blank")];
  let right = 0;

  inputs.forEach(input => {
    const answer = words[Number(input.dataset.index)];
    const correct = plainWord(input.value) === plainWord(answer);

    if (correct) right++;
    input.classList.toggle("is-ok", correct);
    input.classList.toggle("is-miss", !correct);
    if (!correct) input.title = `Answer: ${answer}`;
  });

  const score = Math.round((right / inputs.length) * 100);
  recordPractice(passage, score);

  document.getElementById("practiceResult").innerHTML = `
    ${scoreLine(score)}
    ${right < inputs.length ? `<p class="practice-note">Missed words: ${inputs
      .filter(input => input.classList.contains("is-miss"))
      .map(input => escapeHTML(words[Number(input.dataset.index)])).join(", ")}</p>` : ""}
  `;

  refreshMemoryStrip();
}


/* ---------- Put it in order ---------- */

function renderOrderPractice(passage) {
  const body = document.getElementById("practiceBody");

  // Phrases of 3 or 4 words, shuffled.
  if (!orderPieces.length) {
    const words = wordsOf(practiceText(passage));
    const pieces = [];
    let index = 0;

    while (index < words.length) {
      const size = pieces.length % 2 ? 4 : 3;
      pieces.push({ order: pieces.length, text: words.slice(index, index + size).join(" ") });
      index += size;
    }

    orderPieces = pieces.sort(() => Math.random() - 0.5);
    orderPicked = [];
  }

  const left = orderPieces.filter(piece => !orderPicked.includes(piece));

  body.innerHTML = `
    <p class="practice-note">Tap the phrases in the right order. Tap one in your answer to put it back.</p>

    <div class="order-answer">
      ${orderPicked.map((piece, position) => `
        <button type="button"
          class="order-piece ${memoryChecked ? (piece.order === position ? "is-ok" : "is-miss") : ""}"
          onclick="unpickPiece(${position})">${escapeHTML(piece.text)}</button>
      `).join("") || `<span class="order-placeholder">Your answer builds here</span>`}
    </div>

    <div class="order-pool">
      ${left.map(piece => `
        <button type="button" class="order-piece" onclick="pickPiece(${piece.order})">${escapeHTML(piece.text)}</button>
      `).join("")}
    </div>

    <div class="practice-buttons">
      <button type="button" class="tiny-button" onclick="orderPieces = []; memoryChecked = false; renderPracticeCard()">Shuffle again</button>
      <button type="button" class="tiny-button tiny-button-memory" onclick="checkOrder()" ${left.length ? "disabled" : ""}>Check</button>
    </div>

    <div id="practiceResult"></div>
  `;
}

function pickPiece(order) {
  const piece = orderPieces.find(item => item.order === order);
  memoryChecked = false;
  orderPicked.push(piece);
  renderOrderPractice(memorizationLog.find(item => item.id === memorySelectedId));
}

function unpickPiece(position) {
  memoryChecked = false;
  orderPicked.splice(position, 1);
  renderOrderPractice(memorizationLog.find(item => item.id === memorySelectedId));
}

function checkOrder() {
  const passage = memorizationLog.find(item => item.id === memorySelectedId);
  const right = orderPicked.filter((piece, position) => piece.order === position).length;
  const score = Math.round((right / orderPicked.length) * 100);

  memoryChecked = true;
  recordPractice(passage, score);
  renderOrderPractice(passage);

  document.getElementById("practiceResult").innerHTML = `
    ${scoreLine(score)}
    ${score < 100 ? `<p class="practice-note">Tap the rust phrases to put them back and try again.</p>` : ""}
  `;

  refreshMemoryStrip();
}

// Update the accuracy rings without rebuilding the practice area.
function refreshMemoryStrip() {
  const strip = document.getElementById("memoryStrip");
  const passages = memoryPassages();

  strip.querySelectorAll(".memory-tile").forEach((tile, index) => {
    const accuracy = passageAccuracy(passages[index]);
    const ring = tile.querySelector(".memory-ring");
    ring.style.setProperty("--accuracy", accuracy ?? 0);
    ring.querySelector("span").textContent = accuracy === null ? "–" : `${accuracy}%`;
  });

  const passage = memorizationLog.find(item => item.id === memorySelectedId);
  const tries = passage.practiceHistory.length;
  document.querySelector(".practice-sub").textContent =
    `${passage.translation} · ${passageAccuracy(passage)}% accuracy over ${tries} ${tries === 1 ? "try" : "tries"}`;
}

/* ==========================================
   READING PLANS: CHAPTER TRACKING
========================================== */

let openPlanBook = null;   // which book's chapters are showing

function chapterCount(bookName) {
  return bibleBooks.find(book => book.name === bookName)?.chapters || 0;
}

// The plan's books in Bible order.
function planBooksInOrder(plan) {
  return bibleBooks.map(book => book.name).filter(name => plan.selectedBooks.includes(name));
}

function chaptersRead(plan, bookName) {
  return plan.readChapters?.[bookName] || [];
}

function planChapterTotal(plan) {
  return plan.selectedBooks.reduce((total, name) => total + chapterCount(name), 0);
}

function planChaptersReadCount(plan) {
  return plan.selectedBooks.reduce((total, name) => total + chaptersRead(plan, name).length, 0);
}

// The first unread chapter, in Bible order.
function nextPlanChapter(plan) {
  for (const bookName of planBooksInOrder(plan)) {
    const read = chaptersRead(plan, bookName);

    for (let chapter = 1; chapter <= chapterCount(bookName); chapter++) {
      if (!read.includes(chapter)) return { book: bookName, chapter: chapter };
    }
  }

  return null;
}

// After any change: a book is "completed" once every chapter is read,
// and the plan is finished once every book is.
function finishPlanChange(plan, reopen) {
  plan.completedBooks = plan.selectedBooks.filter(name =>
    chaptersRead(plan, name).length === chapterCount(name)
  );

  const allDone = plan.completedBooks.length === plan.selectedBooks.length;

  if (allDone && plan.status !== "completed") {
    plan.completionDate = new Date().toLocaleDateString("en-CA");
    plan.completedAt = new Date().toISOString();
    plan.status = "completed";
  } else if (!allDone) {
    plan.completionDate = null;
    plan.completedAt = null;
    plan.status = "active";
  }

  saveJournalData();
  updateReadingStats();

  if (reopen) {
    openReadingPlan(plan.id);
  } else {
    renderReadingPlans();
  }

  if (plan.status === "completed" && allDone) {
    setTimeout(() => alert(`"${plan.name}" is finished! It's on your bookcase on the Home page.`), 50);
  }
}

function toggleChapter(planId, bookName, chapter) {
  const plan = readingPlans.find(item => item.id === planId);

  if (!plan) return;

  const read = chaptersRead(plan, bookName);

  plan.readChapters[bookName] = read.includes(chapter)
    ? read.filter(item => item !== chapter)
    : [...read, chapter].sort((a, b) => a - b);

  finishPlanChange(plan, true);
}

function toggleOpenPlanBook(planId, bookName) {
  openPlanBook = openPlanBook === bookName ? null : bookName;
  openReadingPlan(planId);
}

// The ✓ on a card's "Up next": marks that chapter read without opening the plan.
function markNextChapterRead(planId) {
  const plan = readingPlans.find(item => item.id === planId);
  const next = plan && nextPlanChapter(plan);

  if (!next) return;

  plan.readChapters[next.book] = [...chaptersRead(plan, next.book), next.chapter].sort((a, b) => a - b);
  finishPlanChange(plan, false);
}

// The ✓ on a study card's pill: moves your place to the next chapter.
function markStudyNextRead(studyId) {
  const study = readingPlans.find(item => item.id === studyId);

  if (!study) return;

  const here = study.place || study.start;
  const index = study.chapters.indexOf(`${here.book} ${here.chapter}`);
  const next = study.chapters[index + 1];

  if (!next) {
    finishStudy(studyId);
    return;
  }

  setStudyPlace(study, {
    book: next.replace(/ \d+$/, ""),
    chapter: Number(next.match(/\d+$/)[0]),
    verse: 1
  });
}

// One time: plans made before chapter tracking get their checked
// books filled in as fully read, so no progress is lost.
function upgradePlansToChapters() {
  let changed = false;

  readingPlans.forEach(plan => {
    if (plan.kind === "study" || plan.readChapters) return;

    plan.readChapters = {};

    plan.completedBooks.forEach(name => {
      plan.readChapters[name] = Array.from({ length: chapterCount(name) }, (_, index) => index + 1);
    });

    changed = true;
  });

  if (changed) saveJournalData();
}

upgradePlansToChapters();

/* ==========================================
   STATS PAGE
========================================== */

// Changes you make to a book's count on the Stats page, saved on
// their own (like "Genesis: +1") so your plans are never altered.
// They're read fresh each time, because the dashboard counts books
// as the page loads, before this part of the file has run.
function loadBookAdjustments() {
  try {
    return JSON.parse(localStorage.getItem("scriptureBookAdjustments")) || {};
  } catch {
    return {};
  }
}

function saveBookAdjustments(adjustments) {
  localStorage.setItem("scriptureBookAdjustments", JSON.stringify(adjustments));
}

// Times each book was finished in your reading plans.
function planReadCounts() {
  const counts = {};

  bibleBooks.forEach(book => {
    counts[book.name] = 0;
  });

  readingPlans.forEach(plan => {
    plan.completedBooks.forEach(bookName => {
      if (bookName in counts) counts[bookName]++;
    });
  });

  return counts;
}

// Plans plus your own changes. The dashboard uses this too.
function bookReadCounts() {
  const counts = planReadCounts();
  const adjustments = loadBookAdjustments();

  Object.keys(counts).forEach(name => {
    counts[name] = Math.max(0, counts[name] + (adjustments[name] || 0));
  });

  return counts;
}

function setBookReadCount(bookName, value) {
  const wanted = Math.max(0, Math.round(Number(value) || 0));
  const fromPlans = planReadCounts()[bookName];
  const adjustments = loadBookAdjustments();

  adjustments[bookName] = wanted - fromPlans;
  if (adjustments[bookName] === 0) delete adjustments[bookName];

  saveBookAdjustments(adjustments);
  updateReadingStats();
  renderStatsPage();
}

function totalChaptersRead() {
  let total = 0;

  readingPlans.forEach(plan => {
    if (plan.kind === "study") {
      total += chaptersPassed(plan);
    } else {
      total += planChaptersReadCount(plan);
    }
  });

  // Books you added by hand count all their chapters.
  Object.entries(loadBookAdjustments()).forEach(([name, change]) => {
    total += change * chapterCount(name);
  });

  return Math.max(0, total);
}

function averagePracticeScore() {
  const scores = memorizationLog.flatMap(passage =>
    (passage.practiceHistory || []).map(item => item.score)
  );

  return scores.length
    ? Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length)
    : null;
}

function renderStatsPage() {
  const tilesArea = document.getElementById("statsTiles");

  if (!tilesArea) return;

  const counts = bookReadCounts();
  const wholeBible = Math.min(...bibleBooks.map(book => counts[book.name]));
  const plansDone = readingPlans.filter(plan => plan.kind !== "study" && plan.status === "completed").length;
  const studiesDone = readingPlans.filter(plan => plan.kind === "study" && plan.status === "completed").length;
  const practice = averagePracticeScore();

  const tiles = [
    { value: totalChaptersRead().toLocaleString(), label: "Chapters read" },
    { value: wholeBible, label: wholeBible === 1 ? "Time through the Bible" : "Times through the Bible" },
    { value: plansDone, label: plansDone === 1 ? "Reading plan finished" : "Reading plans finished" },
    { value: studiesDone, label: studiesDone === 1 ? "Study finished" : "Studies finished" },
    { value: document.getElementById("memorizedCount")?.textContent || "0", label: "Verses memorized" },
    { value: practice === null ? "–" : `${practice}%`, label: "Practice accuracy" }
  ];

  tilesArea.innerHTML = tiles.map(tile => `
    <div class="stats-tile">
      <span class="stats-tile-value">${tile.value}</span>
      <span class="stats-tile-label">${tile.label}</span>
    </div>
  `).join("");

  // Top five books by times read.
  const top = bibleBooks
    .map(book => ({ name: book.name, count: counts[book.name] }))
    .filter(book => book.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);

  document.getElementById("mostReadBooks").innerHTML = top.length
    ? top.map((book, index) => `
        <span class="most-read-book">
          <span class="most-read-rank">${index + 1}</span>
          ${book.name}
          <span class="most-read-count">×${book.count}</span>
        </span>
      `).join("")
    : `<p class="stats-hint">Finish a book in a reading plan and it will show up here.</p>`;

  // Bars are measured against the most-read book.
  const highest = Math.max(1, ...Object.values(counts));
  const fromPlans = planReadCounts();

  function bars(testament) {
    return bibleBooks
      .filter(book => book.testament === testament)
      .map(book => {
        const count = counts[book.name];
        const length = 34 + 66 * (count / highest);
        const added = count - fromPlans[book.name];
        const detail = `${book.name}: read ${count} ${count === 1 ? "time" : "times"}` +
          (added ? ` (${fromPlans[book.name]} from plans, ${added > 0 ? "+" : ""}${added} added by you)` : "");

        return `
          <div class="book-bar-row">
            <span class="book-bar ${count ? "" : "is-empty"}" style="width: ${length}%" title="${detail}">
              <span class="book-bar-name">${book.name}</span>
            </span>
            <input type="number" class="book-bar-count" min="0" value="${count}"
              aria-label="Times ${book.name} has been read"
              onchange="setBookReadCount('${book.name}', this.value)">
          </div>
        `;
      }).join("");
  }

  document.getElementById("statsOTBars").innerHTML = bars("OT");
  document.getElementById("statsNTBars").innerHTML = bars("NT");
}

// "More info" in a Browse dropdown jumps here and opens that Testament.
function openStatsAt(testament) {
  navigateTo("stats");

  const section = document.getElementById(testament === "OT" ? "statsOT" : "statsNT");
  section.open = true;

  setTimeout(() => {
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 50);
}

/* ==========================================
   STUDY: EDIT A PLAN'S OR STUDY'S NAME AND NOTES
========================================== */

// Swaps the title and description at the top of an open plan
// for a small form. Everything else on the page stays put.
function editPlanDetails(planId) {
  const plan = readingPlans.find(item => item.id === planId);
  const intro = document.querySelector("#planDetail .journey-intro");

  if (!plan || !intro) return;

  intro.innerHTML = `
    <form class="study-form" onsubmit="savePlanDetails(event, '${plan.id}')">
      <label for="editPlanName">Name</label>
      <input type="text" id="editPlanName" required>

      <label for="editPlanDescription">${plan.kind === "study" ? "Notes" : "Description"}</label>
      <textarea id="editPlanDescription"></textarea>

      <div class="study-form-buttons">
        <button type="button" class="tiny-button" onclick="openReadingPlan('${plan.id}')">Cancel</button>
        <button type="submit" class="tiny-button tiny-button-solid">Save</button>
      </div>
    </form>
  `;

  // Filled in with .value so any quotes or symbols in your text stay safe.
  document.getElementById("editPlanName").value = plan.name;
  document.getElementById("editPlanDescription").value = plan.description || "";
  document.getElementById("editPlanName").focus();
}

function savePlanDetails(event, planId) {
  event.preventDefault();

  const plan = readingPlans.find(item => item.id === planId);
  const name = document.getElementById("editPlanName").value.trim();

  if (!plan || !name) return;

  plan.name = name;
  plan.description = document.getElementById("editPlanDescription").value.trim();

  saveJournalData();
  openReadingPlan(planId);
}

/* ==========================================
   STUDY: EDIT A PLAN OR STUDY
   Everything saves as you go. No Save button needed.
========================================== */

// Puts the name and description into their boxes on an open plan.
// Filled in with .value so any quotes or symbols in your text stay safe.
function fillPlanText(plan) {
  document.getElementById("planTitleInput").value = plan.name;

  const notes = document.getElementById("planNotesInput");
  notes.value = plan.description || "";
  growTextBox(notes);
}

// Makes a text box exactly as tall as what's written in it.
function growTextBox(box) {
  box.style.height = "auto";
  box.style.height = `${box.scrollHeight}px`;
}

// Saves the name or description with every letter you type.
function savePlanText(planId, field, text) {
  const plan = readingPlans.find(item => item.id === planId);

  if (!plan) return;

  if (field === "name") {
    if (!text.trim()) return; // never save a blank name
    plan.name = text.trim();
  } else {
    plan.description = text.trim();
    growTextBox(document.getElementById("planNotesInput"));
  }

  saveJournalData();
}

// If you clear the name and tap away, the saved name comes back.
function restorePlanName(planId, input) {
  const plan = readingPlans.find(item => item.id === planId);

  if (plan && !input.value.trim()) input.value = plan.name;
}

// The plan's books while the Edit panel is open.
let editingPlanBooks = [];

// Edit opens a small panel: books for a plan, Begin at / End at for a study.
// Tapping it again (it says "Done" while open) closes it.
function editPlanDetails(planId) {
  const plan = readingPlans.find(item => item.id === planId);
  const intro = document.querySelector("#planDetail .journey-intro");
  const button = document.querySelector("#planDetail .plan-edit-button");

  if (!plan || !intro) return;

  const openPanel = document.getElementById("planEditPanel");

  if (openPanel) {
    openPanel.remove();
    button.textContent = "Edit";
    return;
  }

  button.textContent = "Done";

  const panel = document.createElement("div");
  panel.className = "study-form plan-edit-panel";
  panel.id = "planEditPanel";

  if (plan.kind === "study") {
    panel.innerHTML = `
      <p class="study-form-label">Begin at</p>
      <div class="study-range-row">
        <select id="editStartBook" aria-label="Starting book"></select>
        <select id="editStartChapter" aria-label="Starting chapter" onchange="saveStudyRange('${plan.id}')"></select>
        <input type="number" id="editStartVerse" aria-label="Starting verse" min="1" onchange="saveStudyRange('${plan.id}')">
      </div>

      <p class="study-form-label">End at</p>
      <div class="study-range-row">
        <select id="editEndBook" aria-label="Ending book"></select>
        <select id="editEndChapter" aria-label="Ending chapter" onchange="saveStudyRange('${plan.id}')"></select>
        <input type="number" id="editEndVerse" aria-label="Ending verse" min="1" onchange="saveStudyRange('${plan.id}')">
      </div>

      <p class="stats-hint" id="editRangeHint" hidden>The end needs to come after the beginning.</p>
    `;

    intro.appendChild(panel);
    fillEditRange("Start", plan.start);
    fillEditRange("End", plan.end);
  } else {
    panel.innerHTML = `
      <p class="study-form-label">Books</p>
      <select id="editPlanBookAdd" aria-label="Add a book" onchange="addEditingBook('${plan.id}', this.value)"></select>
      <div class="plan-edit-books" id="editPlanBooks"></div>
    `;

    intro.appendChild(panel);
    renderEditingBooks(plan);
  }
}

// Fills one Begin at / End at row. Changing its book refills its chapters,
// then picking a chapter saves.
function fillEditRange(which, spot) {
  const bookMenu = document.getElementById(`edit${which}Book`);
  const chapterMenu = document.getElementById(`edit${which}Chapter`);

  bookMenu.innerHTML = bibleBooks
    .map(book => `<option value="${book.name}">${book.name}</option>`)
    .join("");

  bookMenu.value = spot.book;
  fillChapterMenu(bookMenu, chapterMenu);
  chapterMenu.value = spot.chapter;
  document.getElementById(`edit${which}Verse`).value = spot.verse;

  bookMenu.onchange = () => fillChapterMenu(bookMenu, chapterMenu);
}

function readEditSpot(which) {
  return {
    book: document.getElementById(`edit${which}Book`).value,
    chapter: Number(document.getElementById(`edit${which}Chapter`).value),
    verse: Number(document.getElementById(`edit${which}Verse`).value)
  };
}

// The plan's books as tags with ×, plus a menu of the books not in it yet.
function renderEditingBooks(plan) {
  editingPlanBooks = [...plan.selectedBooks];

  document.getElementById("editPlanBooks").innerHTML = bibleBooks
    .filter(book => editingPlanBooks.includes(book.name))
    .map(book => `
      <span class="plan-book-tag">
        ${book.name}
        <button type="button" aria-label="Remove ${book.name}" onclick="removeEditingBook('${plan.id}', '${book.name}')">×</button>
      </span>
    `).join("");

  document.getElementById("editPlanBookAdd").innerHTML = `<option value="">+ Add a book</option>` + bibleBooks
    .filter(book => !editingPlanBooks.includes(book.name))
    .map(book => `<option value="${book.name}">${book.name}</option>`)
    .join("");
}

function addEditingBook(planId, bookName) {
  if (!bookName) return;

  savePlanBooks(planId, [...editingPlanBooks, bookName]);
}

function removeEditingBook(planId, bookName) {
  const books = editingPlanBooks.filter(name => name !== bookName);

  if (books.length === 0) {
    alert("A plan needs at least one book.");
    return;
  }

  savePlanBooks(planId, books);
}

// Saves the new book list right away, then reopens the plan with the panel still open.
// Chapters you've checked off stay saved, even for a book you remove,
// so adding that book back brings your progress back too.
function savePlanBooks(planId, books) {
  const plan = readingPlans.find(item => item.id === planId);

  if (!plan) return;

  plan.selectedBooks = bibleBooks
    .map(book => book.name)
    .filter(bookName => books.includes(bookName));

  // Recounts finished books, and finishes or reopens the plan if needed.
  finishPlanChange(plan, true);
  editPlanDetails(planId);
}

// Saves a study's new Begin at / End at as soon as the range makes sense.
function saveStudyRange(studyId) {
  const study = readingPlans.find(item => item.id === studyId);
  const start = readEditSpot("Start");
  const end = readEditSpot("End");
  const hint = document.getElementById("editRangeHint");

  if (!study) return;

  // Still picking a chapter or verse? Wait until both rows are filled in.
  if (!start.chapter || !end.chapter || !start.verse || !end.verse) return;

  hint.hidden = isAtOrAfter(end, start);
  if (!hint.hidden) return;

  // Where you were: the old end if you'd finished, otherwise your saved place.
  let place = study.status === "completed" ? study.end : study.place;

  study.start = start;
  study.end = end;
  study.chapters = chaptersBetween(start, end);

  // Your place moved before the new beginning? You haven't started yet.
  if (place && !isAtOrAfter(place, start)) place = null;

  // At or past the new end? Then it's finished. Otherwise, it's still going.
  if (place && isAtOrAfter(place, end)) {
    study.place = { ...end };
    study.status = "completed";
    study.completionDate = study.completionDate || new Date().toLocaleDateString("en-CA");
    study.completedAt = study.completedAt || new Date().toISOString();
  } else {
    study.place = place;
    study.status = "active";
    study.completionDate = null;
    study.completedAt = null;
  }

  saveJournalData();
  updateReadingStats();
  openReadingPlan(studyId);
  editPlanDetails(studyId);
}
/* ==========================================
   YOUR JOURNEY: MANAGE THE BOOKCASE
   Tap the first plant on the bookcase to edit or delete what's on it.
========================================== */

function toggleShelfManager() {
  const manager = document.getElementById("shelfManager");

  if (!manager) return;

  if (!manager.hidden) {
    manager.hidden = true;
    return;
  }

  document.getElementById("bookcasePopup").hidden = true;
  renderShelfManager();
  manager.hidden = false;

  // Open just under the plant, kept inside the bookcase area.
  const area = document.getElementById("bookcaseArea");
  const plant = area.querySelector(".is-manager");
  const areaBox = area.getBoundingClientRect();
  const plantBox = plant.getBoundingClientRect();
  const left = Math.min(plantBox.left - areaBox.left, areaBox.width - manager.offsetWidth);

  manager.style.left = `${Math.max(left, 0)}px`;
  manager.style.top = `${plantBox.bottom - areaBox.top + 8}px`;
}

function renderShelfManager() {
  const manager = document.getElementById("shelfManager");
  const kinds = { plan: "Reading plan", study: "Study", topic: "Roadmap topic", book: "Book" };

  manager.innerHTML = `
    <div class="shelf-manager-head">
      <p class="roadmap-popup-title">Your bookcase</p>
      <button type="button" class="shelf-manager-close" aria-label="Close" onclick="toggleShelfManager()">×</button>
    </div>

    ${journeyItems.length ? `
      <div class="shelf-manager-list">
        ${journeyItems.map(item => `
          <div class="shelf-manager-row">
            <div class="shelf-manager-text">
              <span class="shelf-manager-kind">${kinds[item.type]}</span>
              <span class="shelf-manager-name">${escapeHTML(item.title)}</span>
              <span class="shelf-manager-date">Finished ${formatPlanDate(item.finished)}</span>
            </div>
                        ${item.type === "book" ? `
              <button type="button" class="tiny-button" onclick="putBookBack('${item.id}')">Unread</button>
            ` : `
              <button type="button" class="tiny-button" onclick="editShelfItem('${item.type}', '${item.id}')">Edit</button>
            `}
            <button type="button" class="tiny-button plan-delete-button" onclick="deleteShelfItem('${item.type}', '${item.id}')">Delete</button>
          </div>
        `).join("")}
      </div>
    ` : `<p class="bookcase-dates">Nothing on your bookcase yet, finish a roadmap topic or plan!</p>`}
  `;
}

// Edit opens the plan or study on the Study page (or the topic in your roadmap),
// where everything saves as you change it.
function editShelfItem(type, id) {
  document.getElementById("shelfManager").hidden = true;
  navigateTo("study");

  if (type === "topic") {
    editTopic(id);
  } else {
    openReadingPlan(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

// Each delete asks first. The list stays open so you can keep tidying.
function deleteShelfItem(type, id) {
  if (type === "topic") deleteTopic(id);
  if (type === "study") deleteStudy(id);
  if (type === "plan") deleteReadingPlan(id);
  if (type === "book") removeBook(id);
  updateReadingStats();
  renderJourneyBookcase();
  renderShelfManager();
}

// "Unread" in the bookcase list puts a book back on your to-read stack.
function putBookBack(bookId) {
  toggleBookRead(bookId);
  renderShelfManager();
}