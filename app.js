(function () {
  "use strict";

  const STORAGE_KEY = "sha_books_catalog_v2";
  const CONFIG = window.ACADEMY_CONFIG || {
    name: "Sayyid Hasani Academy",
    subheading: "Darul Uloom, Oachira",
    phoneDisplay: "7736723639",
    whatsappNumber: "917736723639",
    currencySymbol: "₹"
  };

  const CATEGORIES = window.BOOK_CATEGORIES || [];

  const I18N = {
    ml: {
      newCardTitle: "പുതിയ രചനകൾ",
      upcomingCardTitle: "ഉടൻ പ്രസിദ്ധീകരിക്കപ്പെടുന്നു",
      booksWord: "പുസ്തകങ്ങൾ",
      categoriesEyebrow: "പുസ്തക ശേഖരം",
      categoriesTitle: "വിഭാഗങ്ങൾ തിരഞ്ഞെടുക്കുക",
      addBookQuickBtn: "പുതിയ പുസ്തകം ചേർക്കുക",
      filterAll: "എല്ലാ വിഭാഗങ്ങളും",
      filterNew: "പുതിയ രചനകൾ",
      filterUpcoming: "ഉടൻ പ്രസിദ്ധീകരിക്കപ്പെടുന്നു",
      filterPdf: "E-Book",
      filterPrint: "പ്രിന്റ് ലഭ്യമായവ",
      searchPlaceholder: "പുസ്തകത്തിന്റെ പേര്, രചയിതാവ് തിരയുക...",
      orderGuideEyebrow: "സഹായം",
      orderGuideTitle: "ബുക്കിംഗ് രീതി",
      orderGuideDesc: "ആവശ്യമുള്ള പുസ്തകം തിരഞ്ഞെടുത്ത് മുൻ-പിൻ കവർ പേജുകൾ പരിശോധിക്കുക. E-Book വേണോ വേണ്ടയോ എന്ന് തിരഞ്ഞെടുത്ത് ആ പുസ്തകത്തിലെ വാട്സ്ആപ്പ് ബട്ടണിൽ ക്ലിക്ക് ചെയ്യുമ്പോൾ പുസ്തകത്തിന്റെ പേരും വിവരങ്ങളും 7736723639 എന്ന നമ്പറിലേക്ക് സ്വയം മെസ്സേജായി വരും.",
      emptyMsg: "തിരഞ്ഞെടുത്ത വിഭാഗത്തിൽ പുസ്തകങ്ങളൊന്നും കണ്ടെത്തിയില്ല.",
      resetFilters: "എല്ലാ വിഭാഗങ്ങളും കാണിക്കുക",
      footerContact: "ബന്ധപ്പെടാനുള്ള നമ്പർ:",
      adminTriggerBtn: "Admin",
      adminLockTitle: "അഡ്മിൻ ലോഗിൻ",
      adminLockSub: "പുസ്തകങ്ങൾ ചേർക്കാനും എഡിറ്റ് ചെയ്യാനും അഡ്മിൻ PIN നൽകുക.",
      adminUnlockBtn: "തുറക്കുക",
      adminPinError: "PIN തെറ്റാണ്. വീണ്ടും ശ്രമിക്കുക.",
      lockAdminBtn: "ലോഗൗട്ട്",
      floatingAdminBtn: "അഡ്മിൻ പാനൽ",
      savedReadyNext: "✓ പുസ്തകം സേവ് ചെയ്തു! അടുത്ത പുസ്തകം ഇവിടെ ചേർക്കാം.",
      updatedReadyNext: "✓ മാറ്റങ്ങൾ സേവ് ചെയ്തു! തുടർന്നും എഡിറ്റ് ചെയ്യാം.",
      duplicateTitleNote: "ഇതേ പേരിൽ മുമ്പ് ചേർത്ത പുസ്തകം:",
      frontCover: "Front Cover",
      backCover: "Back Cover",
      inspectCovers: "Front & Back Covers",
      statusNew: "പുതിയ രചന",
      statusUpcoming: "ഉടൻ പ്രസിദ്ധീകരിക്കപ്പെടുന്നു",
      statusCatalog: "ലഭ്യമായ പുസ്തകം",
      priceLabel: "വില:",
      offerPriceLabel: "ഓഫർ വില:",
      freeBadge: "സൗജന്യം (Free)",
      offText: "ഓഫർ",
      pdfAvailable: "E-Book",
      pdfNotAvailable: "E-Book ലഭ്യമല്ല",
      pdfOnlyNotice: "അച്ചടിച്ച പുസ്തകം (Print) മാത്രം ലഭ്യമാണ്.",
      optPrint: "പുസ്തകം മാത്രം",
      optPdf: "E-Book മാത്രം",
      optBoth: "പുസ്തകം + E-Book",
      orderWa: "വാട്സ്ആപ്പിൽ ബുക്ക് ചെയ്യുക",
      prebookWa: "പ്രീ-ബുക്ക് ചെയ്യുക",
      shareLabel: "ഷെയർ",
      shareCopied: "✓ പുസ്തകത്തിന്റെ വിവരങ്ങളും ലിങ്കും കോപ്പി ചെയ്തു",
      shareWa: "WhatsApp-ൽ ഷെയർ ചെയ്യുക",
      moreDetails: "വിശദാംശങ്ങളും കവറും",
      pagesWord: "പേജുകൾ",
      backToCategories: "↑ വിഭാഗങ്ങൾ",
      showAllCategoriesBtn: "← എല്ലാ വിഭാഗങ്ങളും",
      addInCategory: "＋ ചേർക്കുക",
      categoryEmptyText: "ഈ വിഭാഗത്തിൽ ഉടൻ പുസ്തകങ്ങൾ പ്രസിദ്ധീകരിക്കുന്നതാണ്.",
      addBookInThisCat: "＋ ഈ വിഭാഗത്തിൽ പുസ്തകം ചേർക്കുക",
      adminTitle: "പുസ്തക ശേഖരം നിയന്ത്രിക്കുക",
      adminSub: "12 വിഭാഗങ്ങളിലേക്കും പുതിയ പുസ്തകങ്ങൾ ചേർക്കാനും വില, ഓഫർ വില, E-Book ലഭ്യത, കവർ ചിത്രങ്ങൾ എന്നിവ മാറ്റാനും ഇവിടെ സൗകര്യമുണ്ട്.",
      exportBtn: "books-data.js ഡൗൺലോഡ് ചെയ്യുക",
      resetCatalogBtn: "ഡിഫോൾട്ട് ആക്കുക",
      labelCategory: "കാറ്റഗറി / Category *",
      labelTitleMl: "പുസ്തകത്തിന്റെ പേര് (മലയാളം) *",
      labelTitleEn: "Book Title (English)",
      labelAuthorMl: "രചയിതാവ് (മലയാളം)",
      labelAuthorEn: "Author (English)",
      labelStatus: "പുസ്തകത്തിന്റെ വിഭാഗം (Status) *",
      selectPlaceholder: "-- തിരഞ്ഞെടുക്കുക --",
      optNew: "പുതിയ രചനകൾ",
      optUpcoming: "ഉടൻ പ്രസിദ്ധീകരിക്കപ്പെടുന്നു",
      optCatalog: "സാധാരണ പുസ്തകം",
      labelReleaseNote: "പ്രകാശന കുറിപ്പ് (Optional)",
      labelPrice: "വില / Price (₹ — ഫ്രീ ബുക്കിന് 0) *",
      labelOfferPrice: "ഓഫർ വില / Offer Price (₹ - Optional)",
      labelHasPdf: "ഈ പുസ്തകത്തിന് E-Book ലഭ്യമാണ് (E-Book Available)",
      labelPdfPrice: "E-Book വില / E-Book Price (₹ - Optional)",
      labelFrontCover: "മുൻ കവർ ചിത്രം (Upload / URL)",
      labelBackCover: "പിൻ കവർ ചിത്രം (Upload / URL)",
      labelDesc: "വിവരണം (Description)",
      saveBookBtn: "പുസ്തകം സേവ് ചെയ്യുക",
      updateBookBtn: "മാറ്റങ്ങൾ സേവ് ചെയ്യുക",
      cancelEditBtn: "റദ്ദാക്കുക",
      existingBooksTitle: "നിലവിലുള്ള പുസ്തകങ്ങൾ",
      editBtn: "എഡിറ്റ്",
      deleteBtn: "നീക്കം ചെയ്യുക",
      confirmDelete: "ഈ പുസ്തകം നീക്കം ചെയ്യണമോ?",
      confirmReset: "ഡിഫോൾട്ട് പുസ്തക ലിസ്റ്റിലേക്ക് തിരികെ പോകണമോ?"
    },
    en: {
      newCardTitle: "New Writings",
      upcomingCardTitle: "Publishing Soon",
      booksWord: "Books",
      categoriesEyebrow: "Library Collection",
      categoriesTitle: "Browse by Category",
      addBookQuickBtn: "Add New Book",
      filterAll: "All Categories",
      filterNew: "New Writings",
      filterUpcoming: "Publishing Soon",
      filterPdf: "E-Book",
      filterPrint: "Print Available",
      searchPlaceholder: "Search by book title or author...",
      orderGuideEyebrow: "Guide",
      orderGuideTitle: "How to Order",
      orderGuideDesc: "Select a book, inspect its front & back covers, choose your E-Book option, and click that book's WhatsApp button—its title and details auto-fill to 7736723639.",
      emptyMsg: "No books found matching your selected filter.",
      resetFilters: "Show All Categories",
      footerContact: "Contact Number:",
      adminTriggerBtn: "Admin",
      adminLockTitle: "Admin Login",
      adminLockSub: "Enter the Admin PIN to add, edit, or manage books.",
      adminUnlockBtn: "Unlock",
      adminPinError: "Incorrect PIN. Please try again.",
      lockAdminBtn: "Lock",
      floatingAdminBtn: "Admin Panel",
      savedReadyNext: "✓ Book saved! Ready to add the next book.",
      updatedReadyNext: "✓ Changes saved! You can continue adding or editing.",
      duplicateTitleNote: "Previously added title:",
      frontCover: "Front Cover",
      backCover: "Back Cover",
      inspectCovers: "View Both Covers",
      statusNew: "New Writing",
      statusUpcoming: "Publishing Soon",
      statusCatalog: "In Catalog",
      priceLabel: "Price:",
      offerPriceLabel: "Offer Price:",
      freeBadge: "Free Edition",
      offText: "OFF",
      pdfAvailable: "E-Book",
      pdfNotAvailable: "No E-Book Available",
      pdfOnlyNotice: "Available in Print edition only.",
      optPrint: "Print Only",
      optPdf: "E-Book Only",
      optBoth: "Print + E-Book",
      orderWa: "Book on WhatsApp",
      prebookWa: "Pre-book on WhatsApp",
      shareLabel: "Share",
      shareCopied: "✓ Book link & details copied",
      shareWa: "Share on WhatsApp",
      moreDetails: "Covers & Details",
      pagesWord: "Pages",
      backToCategories: "↑ Categories",
      showAllCategoriesBtn: "← All Categories",
      addInCategory: "＋ Add Book",
      categoryEmptyText: "New publications arriving soon in this category.",
      addBookInThisCat: "＋ Add a book to this category",
      adminTitle: "Manage Book Catalog",
      adminSub: "Add books across all 12 categories or update prices, offer prices, E-Book availability, and front/back cover images.",
      exportBtn: "Download books-data.js",
      resetCatalogBtn: "Reset Defaults",
      labelCategory: "Category *",
      labelTitleMl: "Book Title (Malayalam) *",
      labelTitleEn: "Book Title (English)",
      labelAuthorMl: "Author (Malayalam)",
      labelAuthorEn: "Author (English)",
      labelStatus: "Release Status *",
      selectPlaceholder: "-- Select --",
      optNew: "New Writings",
      optUpcoming: "Publishing Soon",
      optCatalog: "Regular Catalog",
      labelReleaseNote: "Release Note (Optional)",
      labelPrice: "Price (₹ — Enter 0 for Free) *",
      labelOfferPrice: "Offer Price (₹ - Optional)",
      labelHasPdf: "E-Book edition is available for this book",
      labelPdfPrice: "E-Book Price (₹ - Optional)",
      labelFrontCover: "Front Cover Image (Upload / URL)",
      labelBackCover: "Back Cover Image (Upload / URL)",
      labelDesc: "Description",
      saveBookBtn: "Save Book",
      updateBookBtn: "Update Book",
      cancelEditBtn: "Cancel",
      existingBooksTitle: "Catalog Books",
      editBtn: "Edit",
      deleteBtn: "Delete",
      confirmDelete: "Remove this book from the catalog?",
      confirmReset: "Restore the default book catalog?"
    }
  };

  const SOURCE_SIG_KEY = "sha_books_source_sig_v2";

  function getCatalogSourceSignature() {
    const list = window.INITIAL_BOOKS || [];
    return `${list.length}:${list.map((b) => `${b.id}|${b.titleMl}|${b.price}|${b.offerPrice}|${b.status}|${b.hasPdf}`).join(";")}`;
  }

  let state = {
    lang: "ml",
    filter: "all",
    selectedCategory: null,
    search: "",
    books: loadBooks(),
    coverSideById: {},
    formatById: {},
    modalBookId: null,
    isAdminUnlocked: false
  };

  const IDB_NAME = "SayyidHasaniAcademyDB";
  const IDB_STORE = "catalog";
  const IDB_KEY = "books_v2";

  function openCatalogDb() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        reject(new Error("IndexedDB unavailable"));
        return;
      }
      const req = window.indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function loadBooksFromIdb() {
    try {
      const db = await openCatalogDb();
      return await new Promise((resolve) => {
        const tx = db.transaction(IDB_STORE, "readonly");
        const req = tx.objectStore(IDB_STORE).get(IDB_KEY);
        req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : null);
        req.onerror = () => resolve(null);
      });
    } catch (e) {
      return null;
    }
  }

  async function saveBooksToIdb(books) {
    try {
      const db = await openCatalogDb();
      return await new Promise((resolve) => {
        const tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).put(books, IDB_KEY);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      });
    } catch (e) {
      return false;
    }
  }

  async function clearBooksFromIdb() {
    try {
      const db = await openCatalogDb();
      await new Promise((resolve) => {
        const tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).delete(IDB_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch (e) {}
  }

  function isSourceUpdated() {
    try {
      return localStorage.getItem(SOURCE_SIG_KEY) !== getCatalogSourceSignature();
    } catch (e) {
      return true;
    }
  }

  function markSourceSynced() {
    try {
      localStorage.setItem(SOURCE_SIG_KEY, getCatalogSourceSignature());
    } catch (e) {}
  }

  function loadBooks() {
    if (!isSourceUpdated()) {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            return parsed;
          }
        }
      } catch (e) {
        console.warn("Could not read saved books:", e);
      }
    }
    return JSON.parse(JSON.stringify(window.INITIAL_BOOKS || []));
  }

  async function saveBooks() {
    markSourceSynced();
    await saveBooksToIdb(state.books);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.books));
    } catch (e) {
      // IndexedDB holds the full catalog even when localStorage 5MB limit is reached
      console.info("Stored catalog in IndexedDB (exceeded localStorage 5MB cache).");
    }
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.ml[key] || key;
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getCategoryObj(categoryId) {
    return CATEGORIES.find((c) => c.id === categoryId) || CATEGORIES[0] || {
      id: "articles",
      nameMl: "ലേഖനങ്ങള്‍",
      nameEn: "Articles",
      icon: "📚"
    };
  }

  function getCategoryTitle(cat) {
    return state.lang === "en" ? cat.nameEn : cat.nameMl;
  }

  function getCategorySubtitle(cat) {
    return state.lang === "en" ? cat.nameMl : cat.nameEn;
  }

  function getCategorySvgIcon(categoryId) {
    const paths = {
      quran: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M9 8h6M9 12h4"/>',
      hadith: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',
      history: '<path d="M3 21h18M5 21V10M19 21V10M9 21V10M15 21V10M2 10l10-6 10 6z"/>',
      "intro-islam": '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
      marriage: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
      rasoolullahi: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
      spiritual: '<path d="M12 22c4-4 6-8 6-13a6 6 0 0 0-12 0c0 5 2 9 6 13z"/><path d="M12 12v10"/>',
      fiqh: '<path d="M12 3v18M5 7h14M3 13l2-6 2 6a2 2 0 0 1-4 0zM17 13l2-6 2 6a2 2 0 0 1-4 0z"/>',
      "hajj-umrah": '<rect x="5" y="6" width="14" height="14" rx="1"/><path d="M5 11h14M10 20v-4h4v4"/>',
      "free-books": '<polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>',
      humanity: '<circle cx="9" cy="7" r="3"/><circle cx="16" cy="8" r="2.5"/><path d="M3 20v-1a5 5 0 0 1 10 0v1M14 20v-1a4 4 0 0 1 7 0v1"/>',
      articles: '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/>'
    };
    const body = paths[categoryId] || paths.quran;
    return `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  function createFallbackCover(title, side) {
    const safeTitle = escapeHtml((title || "Sayyid Hasani Academy").slice(0, 34));
    const sideLabel = side === "back" ? "BACK COVER" : "FRONT COVER";
    const bg = side === "back" ? "#082720" : "#0b332a";
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 560"><rect width="400" height="560" fill="${bg}"/><rect x="18" y="18" width="364" height="524" fill="none" stroke="#C59B38" stroke-width="2" rx="4"/><text x="200" y="96" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#E5C56B">${sideLabel}</text><text x="200" y="255" text-anchor="middle" font-family="Georgia, serif" font-size="20" fill="#FAF7F2" font-weight="bold">${safeTitle}</text><text x="200" y="475" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#FAF7F2" font-weight="bold">SAYYID HASANI ACADEMY</text><text x="200" y="497" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#C59B38">Darul Uloom, Oachira</text></svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function getBookTitle(book) {
    return state.lang === "en" && book.titleEn ? book.titleEn : book.titleMl || book.titleEn || "";
  }

  function getBookSubtitle(book) {
    if (state.lang === "en") return book.titleMl && book.titleMl !== book.titleEn ? book.titleMl : "";
    return book.titleEn && book.titleEn !== book.titleMl ? book.titleEn : "";
  }

  function getBookAuthor(book) {
    return state.lang === "en" && book.authorEn ? book.authorEn : book.authorMl || book.authorEn || CONFIG.name;
  }

  function getBookCategoryLabel(book) {
    const cat = getCategoryObj(book.categoryId);
    return getCategoryTitle(cat);
  }

  function getBookDesc(book) {
    return state.lang === "en" && book.descriptionEn ? book.descriptionEn : book.descriptionMl || book.descriptionEn || "";
  }

  function getReleaseNote(book) {
    return state.lang === "en" && book.releaseNoteEn ? book.releaseNoteEn : book.releaseNoteMl || book.releaseNoteEn || "";
  }

  function getSelectedFormat(book) {
    if (!book.hasPdf) return "print";
    return state.formatById[book.id] || "print";
  }

  function isFreeBook(book) {
    return Number(book.price) === 0;
  }

  function hasValidOffer(book) {
    return !isFreeBook(book) && typeof book.offerPrice === "number" && book.offerPrice > 0 && book.offerPrice < book.price;
  }

  function getDiscountPercent(book) {
    if (!hasValidOffer(book)) return 0;
    return Math.round(((book.price - book.offerPrice) / book.price) * 100);
  }

  function buildWhatsAppUrl(book) {
    const format = getSelectedFormat(book);
    const title = getBookTitle(book);

    let formatText = "Print Book Only (No E-Book)";
    if (!book.hasPdf) {
      formatText = "Print Book Only (E-Book Not Available for this book)";
    } else if (format === "pdf") {
      formatText = "E-Book Edition Only";
    } else if (format === "both") {
      formatText = "Print Book + E-Book Edition";
    }

    let priceLine = `Book Price: ₹${book.price}`;
    if (isFreeBook(book)) {
      priceLine = "Book Price: Free Edition (സൗജന്യം)";
    } else if (hasValidOffer(book)) {
      priceLine = `Book Price: ₹${book.offerPrice} (Offer Price, MRP ₹${book.price})`;
    }

    const pdfPriceLine = !isFreeBook(book) && book.hasPdf && book.pdfPrice && (format === "pdf" || format === "both")
      ? `\nE-Book Price: ₹${book.pdfPrice}`
      : "";

    const message = [
      `Assalamu Alaikum,`,
      `${CONFIG.name}, ${CONFIG.subheading}`,
      ``,
      `Book: ${title}`,
      `Selected Option: ${formatText}`,
      priceLine + pdfPriceLine,
      ``,
      `Please confirm availability and booking details.`
    ].join("\n");

    return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  function updateStaticTranslations() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key));
    });
    document.querySelectorAll(".lang-switch__btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });
  }

  function populateCategorySelect(selectedId) {
    const selectEl = document.getElementById("form-category");
    const targetVal = selectedId !== undefined ? selectedId : selectEl.value;
    const optionsHtml = [
      `<option value="">${escapeHtml(t("selectPlaceholder"))}</option>`,
      ...CATEGORIES.map((cat) => `<option value="${escapeHtml(cat.id)}">${escapeHtml(getCategoryTitle(cat))}</option>`)
    ].join("");
    selectEl.innerHTML = optionsHtml;
    selectEl.value = targetVal || "";
  }

  function getUniqueValues(field) {
    const seen = new Set();
    const out = [];
    state.books.forEach((b) => {
      const val = (b[field] || "").trim();
      if (val && !seen.has(val.toLowerCase())) {
        seen.add(val.toLowerCase());
        out.push(val);
      }
    });
    return out;
  }

  function renderSuggestChips(containerId, values, inputId, onlyWhenQuery) {
    const box = document.getElementById(containerId);
    const inputEl = document.getElementById(inputId);
    if (!box || !inputEl) return;

    const query = inputEl.value.trim().toLowerCase();
    let matches = values;
    if (onlyWhenQuery) {
      if (!query) {
        box.innerHTML = "";
        box.classList.add("hidden");
        return;
      }
      matches = values.filter((v) => v.toLowerCase().includes(query) && v.toLowerCase() !== query);
    } else if (query) {
      matches = values.filter((v) => v.toLowerCase().includes(query) && v.toLowerCase() !== query);
    }

    if (matches.length === 0) {
      box.innerHTML = "";
      box.classList.add("hidden");
      return;
    }

    box.classList.remove("hidden");
    const prefix = onlyWhenQuery ? `<span class="suggest-dup-note">${escapeHtml(t("duplicateTitleNote"))}</span>` : "";
    box.innerHTML = prefix + matches.slice(0, 6).map((val) => (
      `<button type="button" class="suggest-chip" data-fill-input="${escapeHtml(inputId)}" data-fill-value="${escapeHtml(val)}">${escapeHtml(val)}</button>`
    )).join("");
  }

  function refreshFormSuggestions() {
    const sets = [
      ["title-ml-suggestions", "titleMl"],
      ["title-en-suggestions", "titleEn"],
      ["author-ml-suggestions", "authorMl"],
      ["author-en-suggestions", "authorEn"]
    ];
    sets.forEach(([listId, field]) => {
      const el = document.getElementById(listId);
      if (!el) return;
      el.innerHTML = getUniqueValues(field).map((v) => `<option value="${escapeHtml(v)}"></option>`).join("");
    });

    renderSuggestChips("author-ml-chips", getUniqueValues("authorMl"), "form-author-ml", false);
    renderSuggestChips("author-en-chips", getUniqueValues("authorEn"), "form-author-en", false);
    renderSuggestChips("title-ml-chips", getUniqueValues("titleMl"), "form-title-ml", true);
    renderSuggestChips("title-en-chips", getUniqueValues("titleEn"), "form-title-en", true);
  }

  function showAdminToast(message) {
    const toast = document.getElementById("admin-toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove("hidden");
    window.clearTimeout(toast._timer);
    toast._timer = window.setTimeout(() => toast.classList.add("hidden"), 4000);
  }

  const heroSlideTimers = { new: null, upcoming: null };

  function renderHeroThumbs(containerId, titleId, list, key) {
    const el = document.getElementById(containerId);
    const titleEl = document.getElementById(titleId);
    if (!el) return;

    if (heroSlideTimers[key]) {
      window.clearInterval(heroSlideTimers[key]);
      heroSlideTimers[key] = null;
    }

    if (list.length === 0) {
      el.innerHTML = "";
      el.classList.add("hidden");
      if (titleEl) {
        titleEl.textContent = "";
        titleEl.classList.add("hidden");
      }
      return;
    }
    el.classList.remove("hidden");

    const slidesHtml = list.map((book, idx) => {
      const src = book.frontCover || createFallbackCover(getBookTitle(book), "front");
      const cls = idx === 0 ? "is-active" : (list.length > 1 && idx === 1 ? "is-next" : "");
      return `<img class="hero-thumb-slide ${cls}" src="${escapeHtml(src)}" alt="" />`;
    }).join("");

    const dotsCount = Math.min(list.length, 6);
    const dotsHtml = list.length > 1
      ? `<div class="hero-thumb-dots">${Array.from({ length: dotsCount }, (_, i) => `<span class="hero-thumb-dot ${i === 0 ? "active" : ""}"></span>`).join("")}</div>`
      : "";

    el.innerHTML = `<div class="hero-thumb-stage">${slidesHtml}</div>${dotsHtml}`;

    if (titleEl) {
      titleEl.textContent = getBookTitle(list[0]);
      titleEl.classList.remove("hidden");
    }

    if (list.length <= 1) return;

    let activeIdx = 0;
    const slideEls = el.querySelectorAll(".hero-thumb-slide");
    const dotEls = el.querySelectorAll(".hero-thumb-dot");

    heroSlideTimers[key] = window.setInterval(() => {
      const prevIdx = activeIdx;
      activeIdx = (activeIdx + 1) % list.length;
      const nextIdx = (activeIdx + 1) % list.length;

      slideEls.forEach((img, idx) => {
        img.classList.remove("is-active", "is-next", "is-leaving");
        if (idx === activeIdx) {
          img.classList.add("is-active");
        } else if (idx === prevIdx) {
          img.classList.add("is-leaving");
        } else if (list.length > 2 && idx === nextIdx) {
          img.classList.add("is-next");
        }
      });

      const dotActive = activeIdx % dotsCount;
      dotEls.forEach((dot, idx) => {
        dot.classList.toggle("active", idx === dotActive);
      });

      if (titleEl) {
        titleEl.style.opacity = "0";
        window.setTimeout(() => {
          titleEl.textContent = getBookTitle(list[activeIdx]);
          titleEl.style.opacity = "1";
        }, 200);
      }
    }, 2800);
  }

  function updateCounts() {
    const newBooks = state.books.filter((b) => b.status === "new");
    const upcomingBooks = state.books.filter((b) => b.status === "upcoming");
    const counts = {
      all: state.books.length,
      new: newBooks.length,
      upcoming: upcomingBooks.length,
      pdf: state.books.filter((b) => b.hasPdf).length,
      printAvailable: state.books.filter((b) => b.hasPrint !== false).length
    };

    document.getElementById("count-all").textContent = counts.all;
    document.getElementById("count-new").textContent = counts.new;
    document.getElementById("count-upcoming").textContent = counts.upcoming;
    document.getElementById("count-pdf").textContent = counts.pdf;
    document.getElementById("count-print").textContent = counts.printAvailable;
    document.getElementById("count-new-hero").textContent = counts.new;
    document.getElementById("count-upcoming-hero").textContent = counts.upcoming;

    renderHeroThumbs("hero-thumbs-new", "hero-title-new", newBooks, "new");
    renderHeroThumbs("hero-thumbs-upcoming", "hero-title-upcoming", upcomingBooks, "upcoming");
  }

  function renderCategoryNavGrid() {
    const grid = document.getElementById("categories-grid");
    grid.innerHTML = CATEGORIES.map((cat) => {
      const count = state.books.filter((b) => b.categoryId === cat.id).length;
      const isActive = state.selectedCategory === cat.id;
      return `
        <button type="button" class="category-nav-card ${isActive ? "active" : ""}" data-jump-category="${escapeHtml(cat.id)}" data-cat="${escapeHtml(cat.id)}" aria-pressed="${isActive ? "true" : "false"}">
          <span class="category-nav-card__icon" aria-hidden="true">${getCategorySvgIcon(cat.id)}</span>
          <span class="category-nav-card__text">
            <span class="category-nav-card__title">${escapeHtml(getCategoryTitle(cat))}</span>
            <span class="category-nav-card__sub">${escapeHtml(getCategorySubtitle(cat))}</span>
          </span>
          <span class="category-nav-card__count">${count}</span>
        </button>
      `;
    }).join("");
  }

  function matchesFilter(book) {
    const q = state.search.trim().toLowerCase();
    if (state.selectedCategory && book.categoryId !== state.selectedCategory) return false;
    if (state.filter === "new" && book.status !== "new") return false;
    if (state.filter === "upcoming" && book.status !== "upcoming") return false;
    if (state.filter === "pdf" && !book.hasPdf) return false;
    if (state.filter === "print" && book.hasPrint === false) return false;

    if (q) {
      const cat = getCategoryObj(book.categoryId);
      const haystack = [
        book.titleMl,
        book.titleEn,
        book.authorMl,
        book.authorEn,
        cat.nameMl,
        cat.nameEn
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    }
    return true;
  }

  function renderPriceHtml(book) {
    const format = getSelectedFormat(book);

    if (isFreeBook(book)) {
      return `
        <div class="price-box">
          <span class="price-box__label">${escapeHtml(t("priceLabel"))}</span>
          <span class="price-box__free">${escapeHtml(t("freeBadge"))}</span>
        </div>
      `;
    }

    const offer = hasValidOffer(book);
    let mainPriceHtml = "";
    if (offer) {
      mainPriceHtml = `
        <span class="price-box__label">${escapeHtml(t("offerPriceLabel"))}</span>
        <span class="price-box__current">${CONFIG.currencySymbol}${book.offerPrice}</span>
        <span class="price-box__original">${CONFIG.currencySymbol}${book.price}</span>
      `;
    } else {
      mainPriceHtml = `
        <span class="price-box__label">${escapeHtml(t("priceLabel"))}</span>
        <span class="price-box__current">${CONFIG.currencySymbol}${book.price}</span>
      `;
    }

    let pdfPriceHtml = "";
    if (book.hasPdf && typeof book.pdfPrice === "number" && book.pdfPrice > 0) {
      const highlight = format === "pdf" || format === "both" ? " • ✓" : "";
      pdfPriceHtml = `<div class="price-box__pdf-note">E-Book: ${CONFIG.currencySymbol}${book.pdfPrice}${highlight}</div>`;
    }

    return `<div class="price-box">${mainPriceHtml}${pdfPriceHtml}</div>`;
  }

  function renderPdfBoxHtml(book, contextPrefix) {
    const format = getSelectedFormat(book);
    if (!book.hasPdf) {
      return `
        <div class="pdf-box">
          <div class="pdf-box__head">
            <span class="pdf-availability-pill pdf-availability-pill--no">${escapeHtml(t("pdfNotAvailable"))}</span>
          </div>
          <p class="pdf-unavailable-note">${escapeHtml(t("pdfOnlyNotice"))}</p>
        </div>
      `;
    }

    return `
      <div class="pdf-box">
        <div class="pdf-box__head">
          <span class="pdf-availability-pill pdf-availability-pill--yes">${escapeHtml(t("pdfAvailable"))}</span>
        </div>
        <div class="format-options" role="group" aria-label="Book Format">
          <button type="button" class="format-btn ${format === "print" ? "active" : ""}" data-action="set-format" data-id="${escapeHtml(book.id)}" data-format="print" data-ctx="${contextPrefix}">
            ${escapeHtml(t("optPrint"))}
          </button>
          <button type="button" class="format-btn ${format === "pdf" ? "active" : ""}" data-action="set-format" data-id="${escapeHtml(book.id)}" data-format="pdf" data-ctx="${contextPrefix}">
            ${escapeHtml(t("optPdf"))}
          </button>
          <button type="button" class="format-btn ${format === "both" ? "active" : ""}" data-action="set-format" data-id="${escapeHtml(book.id)}" data-format="both" data-ctx="${contextPrefix}">
            ${escapeHtml(t("optBoth"))}
          </button>
        </div>
      </div>
    `;
  }

  function renderStatusBadge(book) {
    if (book.status === "new") {
      return `<span class="status-badge status-badge--new">★ ${escapeHtml(t("statusNew"))}</span>`;
    }
    if (book.status === "upcoming") {
      return `<span class="status-badge status-badge--upcoming">◷ ${escapeHtml(t("statusUpcoming"))}</span>`;
    }
    return `<span class="status-badge status-badge--catalog">${escapeHtml(t("statusCatalog"))}</span>`;
  }

  function renderWhatsAppIcon() {
    return `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .11 5.36.11 11.95c0 2.1.55 4.16 1.6 5.97L0 24l6.24-1.64a11.9 11.9 0 0 0 5.82 1.49h.01c6.59 0 11.95-5.36 11.95-11.95 0-3.19-1.24-6.19-3.5-8.42ZM12.06 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.7.97.99-3.6-.24-.37a9.88 9.88 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.85-9.91 9.85Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"/></svg>`;
  }

  function renderShareIcon() {
    return `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`;
  }

  function getBookShareUrl(book) {
    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      // Per-book share page: it carries this book's title and front-cover
      // as Open Graph tags, so Facebook / WhatsApp previews show the book
      // cover instead of the site logo. Humans are redirected to the book.
      return `${window.location.origin}/book/${encodeURIComponent(book.id)}.html`;
    }
    return "";
  }

  async function getBookCoverFile(book) {
    // Front covers are JPEG data URIs in books-data.js. Convert one to a
    // real File so the system share sheet can attach the cover image.
    // SVG / fallback covers are skipped: they cannot be shared as a photo.
    try {
      const src = book.frontCover || "";
      if (!src.startsWith("data:image/jpeg;base64,")) return null;
      const res = await fetch(src);
      const blob = await res.blob();
      if (!blob || blob.size === 0) return null;
      const safeTitle = (getBookTitle(book) || "book").replace(/[^\w\-]+/g, "_").slice(0, 60) || "book";
      return new File([blob], `${safeTitle}.jpg`, { type: "image/jpeg" });
    } catch (e) {
      return null;
    }
  }

  function buildSharePayload(book) {
    const title = getBookTitle(book);
    const priceText = isFreeBook(book)
      ? t("freeBadge")
      : hasValidOffer(book)
      ? `₹${book.offerPrice} (MRP ₹${book.price})`
      : `₹${book.price}`;
    const pdfText = book.hasPdf ? t("pdfAvailable") : t("pdfNotAvailable");
    const url = getBookShareUrl(book);
    const lines = [
      `📚 ${title}`,
      `${CONFIG.name}, ${CONFIG.subheading}`,
      `${priceText} • ${pdfText}`,
      `Order / Enquiry: ${CONFIG.phoneDisplay}`
    ];
    if (url) lines.push(url);
    return {
      title: `${title} — ${CONFIG.name}`,
      text: lines.join("\n"),
      // navigator.share already sends `url` separately, so use this
      // version there — otherwise WhatsApp shows the link twice.
      textNoUrl: url ? lines.slice(0, -1).join("\n") : lines.join("\n"),
      url
    };
  }

  function showShareToast(shareText) {
    let toast = document.getElementById("share-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "share-toast";
      toast.className = "share-toast";
      document.body.appendChild(toast);
    }
    const waShareHref = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    toast.innerHTML = `
      <span>${escapeHtml(t("shareCopied"))}</span>
      <a href="${escapeHtml(waShareHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("shareWa"))}</a>
    `;
    toast.classList.remove("hidden");
    window.clearTimeout(toast._timer);
    toast._timer = window.setTimeout(() => toast.classList.add("hidden"), 5500);
  }

  async function shareBook(book) {
    const payload = buildSharePayload(book);
    if (navigator.share) {
      // First try sharing the actual front-cover image as a file, so the
      // recipient sees the book cover in WhatsApp instead of a link preview.
      try {
        const coverFile = await getBookCoverFile(book);
        if (coverFile && (!navigator.canShare || navigator.canShare({ files: [coverFile] }))) {
          await navigator.share({
            title: payload.title,
            text: payload.textNoUrl,
            files: [coverFile],
            ...(payload.url ? { url: payload.url } : {})
          });
          return;
        }
      } catch (err) {
        if (err && err.name === "AbortError") return;
        // Fall through to the plain link share below.
      }
      try {
        await navigator.share({
          title: payload.title,
          text: payload.textNoUrl,
          ...(payload.url ? { url: payload.url } : {})
        });
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(payload.text);
      }
    } catch (e) {}
    showShareToast(payload.text);
  }

  function renderBookCardHtml(book) {
    const side = state.coverSideById[book.id] || "front";
    const isBack = side === "back";
    const frontImg = book.frontCover || createFallbackCover(getBookTitle(book), "front");
    const backImg = book.backCover || createFallbackCover(getBookTitle(book), "back");
    const discount = getDiscountPercent(book);
    const releaseNote = getReleaseNote(book);
    const subtitle = getBookSubtitle(book);
    const waLabel = book.status === "upcoming" ? t("prebookWa") : t("orderWa");
    const waClass = book.status === "upcoming" ? "btn-wa-order btn-wa-order--upcoming" : "btn-wa-order";

    return `
      <article class="book-card" data-book-id="${escapeHtml(book.id)}">
        <div class="book-card__cover-zone">
          <div class="book-card__badges">
            ${renderStatusBadge(book)}
            ${discount > 0 ? `<span class="offer-pill">${discount}% ${escapeHtml(t("offText"))}</span>` : ""}
          </div>

          <div class="cover-stage ${isBack ? "is-flipped" : ""}" data-action="flip-cover" data-id="${escapeHtml(book.id)}" title="${escapeHtml(t("frontCover"))} / ${escapeHtml(t("backCover"))}">
            <div class="cover-flipper">
              <div class="cover-face cover-face--front">
                <img src="${escapeHtml(frontImg)}" alt="${escapeHtml(getBookTitle(book))} - ${escapeHtml(t("frontCover"))}" loading="lazy" />
              </div>
              <div class="cover-face cover-face--back">
                <img src="${escapeHtml(backImg)}" alt="${escapeHtml(getBookTitle(book))} - ${escapeHtml(t("backCover"))}" loading="lazy" />
              </div>
            </div>
          </div>

          <div class="cover-controls">
            <div class="cover-toggle-group" role="group" aria-label="Cover Side">
              <button type="button" class="cover-toggle-btn ${!isBack ? "active" : ""}" data-action="set-cover" data-id="${escapeHtml(book.id)}" data-side="front">
                ${escapeHtml(t("frontCover"))}
              </button>
              <button type="button" class="cover-toggle-btn ${isBack ? "active" : ""}" data-action="set-cover" data-id="${escapeHtml(book.id)}" data-side="back">
                ${escapeHtml(t("backCover"))}
              </button>
            </div>
            <button type="button" class="cover-zoom-btn" data-action="open-modal" data-id="${escapeHtml(book.id)}" title="${escapeHtml(t("inspectCovers"))}" aria-label="${escapeHtml(t("inspectCovers"))}">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
            </button>
          </div>
        </div>

        <div class="book-card__body">
          <div>
            <div class="book-card__category">${escapeHtml(getBookCategoryLabel(book))}</div>
            <h3 class="book-card__title">${escapeHtml(getBookTitle(book))}</h3>
            ${subtitle ? `<p class="book-card__subtitle">${escapeHtml(subtitle)}</p>` : ""}
            <p class="book-card__author">${escapeHtml(getBookAuthor(book))}</p>
            ${releaseNote ? `<div class="book-card__release-note">${escapeHtml(releaseNote)}</div>` : ""}
          </div>

          ${renderPriceHtml(book)}
          ${renderPdfBoxHtml(book, "card")}

          <div class="book-card__actions">
            <a href="${escapeHtml(buildWhatsAppUrl(book))}" target="_blank" rel="noopener noreferrer" class="${waClass}">
              ${renderWhatsAppIcon()}
              <span>${escapeHtml(waLabel)}</span>
            </a>
            <div class="book-card__sub-actions">
              <button type="button" class="btn-details" data-action="open-modal" data-id="${escapeHtml(book.id)}">
                ${escapeHtml(t("moreDetails"))}
              </button>
              <button type="button" class="btn-share" data-action="share-book" data-id="${escapeHtml(book.id)}" title="${escapeHtml(t("shareLabel"))}">
                ${renderShareIcon()}
                <span>${escapeHtml(t("shareLabel"))}</span>
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderBooks() {
    updateCounts();
    renderCategoryNavGrid();

    const container = document.getElementById("catalog-boxes");
    const emptyState = document.getElementById("empty-state");
    const isFiltering = state.filter !== "all" || state.search.trim() !== "";
    const categoriesToRender = state.selectedCategory
      ? CATEGORIES.filter((c) => c.id === state.selectedCategory)
      : CATEGORIES;

    let renderedCount = 0;
    const boxesHtml = categoriesToRender.map((cat) => {
      const catBooks = state.books.filter((b) => b.categoryId === cat.id && matchesFilter(b));
      if (isFiltering && !state.selectedCategory && catBooks.length === 0) {
        return "";
      }
      renderedCount += catBooks.length;

      const adminEmptyAddBtn = state.isAdminUnlocked
        ? `<button type="button" class="btn-secondary btn-compact" data-add-in-category="${escapeHtml(cat.id)}">${escapeHtml(t("addBookInThisCat"))}</button>`
        : "";

      const bodyHtml = catBooks.length > 0
        ? `<div class="books-grid">${catBooks.map(renderBookCardHtml).join("")}</div>`
        : `
          <div class="category-empty">
            <span>${escapeHtml(t("categoryEmptyText"))}</span>
            ${adminEmptyAddBtn}
          </div>
        `;

      const adminHeaderAddBtn = state.isAdminUnlocked
        ? `<button type="button" class="btn-ghost-sm" data-add-in-category="${escapeHtml(cat.id)}">${escapeHtml(t("addInCategory"))}</button>`
        : "";

      const backBtnHtml = state.selectedCategory
        ? `<button type="button" class="btn-ghost-sm" data-clear-category="true">${escapeHtml(t("showAllCategoriesBtn"))}</button>`
        : `<button type="button" class="btn-ghost-sm" data-scroll-top="categories">${escapeHtml(t("backToCategories"))}</button>`;

      return `
        <section class="category-box" id="cat-box-${escapeHtml(cat.id)}" data-cat="${escapeHtml(cat.id)}" aria-labelledby="cat-title-${escapeHtml(cat.id)}">
          <div class="category-box__header">
            <div class="category-box__title-wrap">
              <div class="category-box__icon" aria-hidden="true">${getCategorySvgIcon(cat.id)}</div>
              <div>
                <h2 class="category-box__title" id="cat-title-${escapeHtml(cat.id)}">${escapeHtml(getCategoryTitle(cat))}</h2>
                <p class="category-box__subtitle">${escapeHtml(getCategorySubtitle(cat))}</p>
              </div>
            </div>
            <div class="category-box__actions">
              <span class="category-box__count-pill">${catBooks.length} ${escapeHtml(t("booksWord"))}</span>
              ${adminHeaderAddBtn}
              ${backBtnHtml}
            </div>
          </div>
          ${bodyHtml}
        </section>
      `;
    }).join("");

    if (isFiltering && !state.selectedCategory && renderedCount === 0) {
      container.innerHTML = "";
      emptyState.classList.remove("hidden");
      return;
    }

    emptyState.classList.add("hidden");
    container.innerHTML = boxesHtml;
  }

  function renderBookModal() {
    const modal = document.getElementById("book-modal");
    const body = document.getElementById("book-modal-body");
    if (!state.modalBookId) {
      modal.classList.add("hidden");
      return;
    }

    const book = state.books.find((b) => b.id === state.modalBookId);
    if (!book) {
      state.modalBookId = null;
      modal.classList.add("hidden");
      return;
    }

    const frontImg = book.frontCover || createFallbackCover(getBookTitle(book), "front");
    const backImg = book.backCover || createFallbackCover(getBookTitle(book), "back");
    const waLabel = book.status === "upcoming" ? t("prebookWa") : t("orderWa");
    const waClass = book.status === "upcoming" ? "btn-wa-order btn-wa-order--upcoming" : "btn-wa-order";
    const subtitle = getBookSubtitle(book);
    const releaseNote = getReleaseNote(book);

    body.innerHTML = `
      <div class="modal-book-layout">
        <div class="modal-covers-pair">
          <div class="modal-cover-item">
            <img src="${escapeHtml(frontImg)}" alt="${escapeHtml(getBookTitle(book))} - ${escapeHtml(t("frontCover"))}" />
            <span class="modal-cover-label">${escapeHtml(t("frontCover"))}</span>
          </div>
          <div class="modal-cover-item">
            <img src="${escapeHtml(backImg)}" alt="${escapeHtml(getBookTitle(book))} - ${escapeHtml(t("backCover"))}" />
            <span class="modal-cover-label">${escapeHtml(t("backCover"))}</span>
          </div>
        </div>

        <div class="modal-book-info">
          ${renderStatusBadge(book)}
          <h2 id="modal-book-title">${escapeHtml(getBookTitle(book))}</h2>
          ${subtitle ? `<p class="book-card__subtitle">${escapeHtml(subtitle)}</p>` : ""}
          <p class="book-card__author">${escapeHtml(getBookAuthor(book))}</p>
          <p class="modal-book-desc">${escapeHtml(getBookDesc(book))}</p>

          <div class="modal-meta-row">
            <span class="modal-meta-chip">${escapeHtml(getBookCategoryLabel(book))}</span>
            ${book.pages ? `<span class="modal-meta-chip">${escapeHtml(book.pages)} ${escapeHtml(t("pagesWord"))}</span>` : ""}
            ${releaseNote ? `<span class="modal-meta-chip">${escapeHtml(releaseNote)}</span>` : ""}
          </div>

          <div style="display:grid; gap:0.85rem;">
            ${renderPriceHtml(book)}
            ${renderPdfBoxHtml(book, "modal")}
            <div class="book-card__cta-row">
              <a href="${escapeHtml(buildWhatsAppUrl(book))}" target="_blank" rel="noopener noreferrer" class="${waClass}">
                ${renderWhatsAppIcon()}
                <span>${escapeHtml(waLabel)}</span>
              </a>
              <button type="button" class="btn-share" data-action="share-book" data-id="${escapeHtml(book.id)}" title="${escapeHtml(t("shareLabel"))}">
                ${renderShareIcon()}
                <span>${escapeHtml(t("shareLabel"))}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    modal.classList.remove("hidden");
  }

  function renderAdminList() {
    const listEl = document.getElementById("admin-books-list");
    listEl.innerHTML = state.books
      .map((book) => {
        const cat = getCategoryObj(book.categoryId);
        const priceTxt = isFreeBook(book)
          ? "FREE"
          : `₹${book.price}${hasValidOffer(book) ? ` → Offer ₹${book.offerPrice}` : ""}`;
        const pdfTxt = book.hasPdf ? "E-Book ✓" : "Print Only";
        return `
          <div class="admin-book-row">
            <div class="admin-book-row__info">
              <strong>${escapeHtml(book.titleMl || book.titleEn)}</strong>
              <span>${escapeHtml(cat.nameMl)} • ${escapeHtml(book.status.toUpperCase())} • ${priceTxt} • ${pdfTxt}</span>
            </div>
            <div class="admin-book-row__btns">
              <button type="button" class="btn-secondary" data-admin-edit="${escapeHtml(book.id)}">${escapeHtml(t("editBtn"))}</button>
              <button type="button" class="btn-danger-outline" data-admin-delete="${escapeHtml(book.id)}">${escapeHtml(t("deleteBtn"))}</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function setFilter(nextFilter, clearCategory) {
    state.filter = nextFilter;
    if (clearCategory) {
      state.selectedCategory = null;
    }
    document.querySelectorAll(".filter-tab").forEach((tab) => {
      const active = tab.dataset.filter === nextFilter;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });
    renderBooks();
  }

  function jumpToCategoryBox(categoryId) {
    if (state.selectedCategory === categoryId) {
      state.selectedCategory = null;
      renderBooks();
      return;
    }

    state.selectedCategory = categoryId;
    state.search = "";
    document.getElementById("search-input").value = "";
    setFilter("all", false);

    const targetBox = document.getElementById(`cat-box-${categoryId}`);
    if (!targetBox) return;

    targetBox.scrollIntoView({ behavior: "smooth", block: "start" });
    document.querySelectorAll(".category-box.is-highlighted").forEach((el) => el.classList.remove("is-highlighted"));
    targetBox.classList.add("is-highlighted");
    window.setTimeout(() => targetBox.classList.remove("is-highlighted"), 1800);
  }

  function syncAdminModalView() {
    const lockScreen = document.getElementById("admin-lock-screen");
    const panelContent = document.getElementById("admin-panel-content");
    const pinError = document.getElementById("admin-pin-error");
    const floatingBar = document.getElementById("floating-admin-bar");
    pinError.classList.add("hidden");
    floatingBar.classList.toggle("hidden", !state.isAdminUnlocked);

    if (state.isAdminUnlocked) {
      lockScreen.classList.add("hidden");
      panelContent.classList.remove("hidden");
      refreshFormSuggestions();
      renderAdminList();
    } else {
      lockScreen.classList.remove("hidden");
      panelContent.classList.add("hidden");
      document.getElementById("admin-pin-input").value = "";
    }
  }

  function openAdminModalWithCategory(categoryId) {
    resetBookForm();
    if (categoryId && state.isAdminUnlocked) {
      populateCategorySelect(categoryId);
      if (categoryId === "free-books") {
        document.getElementById("form-price").value = 0;
      }
    }
    syncAdminModalView();
    document.getElementById("admin-modal").classList.remove("hidden");
    if (!state.isAdminUnlocked) {
      window.setTimeout(() => document.getElementById("admin-pin-input").focus(), 50);
    }
  }

  function readFileAsDataUrl(fileInput) {
    return new Promise((resolve) => {
      const file = fileInput.files && fileInput.files[0];
      if (!file) {
        resolve(null);
        return;
      }

      if (file.type === "image/svg+xml") {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(file);
        return;
      }

      const objectUrl = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        try {
          const maxW = 600;
          const maxH = 840;
          const scale = Math.min(1, maxW / img.width, maxH / img.height);
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const compressed = canvas.toDataURL("image/jpeg", 0.82);
          URL.revokeObjectURL(objectUrl);
          resolve(compressed);
        } catch (err) {
          URL.revokeObjectURL(objectUrl);
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = () => resolve(null);
          reader.readAsDataURL(file);
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(file);
      };
      img.src = objectUrl;
    });
  }

  function resetBookForm() {
    document.getElementById("book-form").reset();
    document.getElementById("form-book-id").value = "";
    populateCategorySelect("");
    document.getElementById("form-status").value = "";
    document.getElementById("form-has-pdf").checked = true;
    document.getElementById("pdf-price-field").classList.remove("hidden");
    document.getElementById("save-book-btn").textContent = t("saveBookBtn");
    document.getElementById("cancel-edit-btn").classList.add("hidden");
    refreshFormSuggestions();
  }

  function populateBookForm(book) {
    document.getElementById("form-book-id").value = book.id;
    populateCategorySelect(book.categoryId);
    document.getElementById("form-title-ml").value = book.titleMl || "";
    document.getElementById("form-title-en").value = book.titleEn || "";
    document.getElementById("form-author-ml").value = book.authorMl || "";
    document.getElementById("form-author-en").value = book.authorEn || "";
    document.getElementById("form-status").value = book.status || "catalog";
    document.getElementById("form-release-note").value = book.releaseNoteMl || "";
    document.getElementById("form-price").value = book.price ?? "";
    document.getElementById("form-offer-price").value = book.offerPrice || "";
    document.getElementById("form-has-pdf").checked = Boolean(book.hasPdf);
    document.getElementById("form-pdf-price").value = book.pdfPrice ?? "";
    document.getElementById("pdf-price-field").classList.toggle("hidden", !book.hasPdf);
    document.getElementById("form-front-url").value = book.frontCover || "";
    document.getElementById("form-back-url").value = book.backCover || "";
    document.getElementById("form-desc-ml").value = book.descriptionMl || "";
    document.getElementById("save-book-btn").textContent = t("updateBookBtn");
    document.getElementById("cancel-edit-btn").classList.remove("hidden");
    refreshFormSuggestions();
    document.getElementById("book-form").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function exportBooksDataJs() {
    const content = [
      `window.ACADEMY_CONFIG = ${JSON.stringify(CONFIG, null, 2)};`,
      ``,
      `window.BOOK_CATEGORIES = ${JSON.stringify(CATEGORIES, null, 2)};`,
      ``,
      `window.INITIAL_BOOKS = ${JSON.stringify(state.books, null, 2)};`,
      ``
    ].join("\n");

    const blob = new Blob([content], { type: "application/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "books-data.js";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function bindEvents() {
    // Language Switcher
    document.querySelectorAll(".lang-switch__btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        updateStaticTranslations();
        populateCategorySelect();
        renderBooks();
        if (state.modalBookId) renderBookModal();
        renderAdminList();
      });
    });

    // Filter Tabs
    document.querySelectorAll(".filter-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const filter = tab.dataset.filter;
        setFilter(filter, filter === "all");
      });
    });

    // Hero Quick Filter Cards (New & Upcoming)
    document.querySelectorAll("[data-quick-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setFilter(btn.getAttribute("data-quick-filter"), true);
        document.getElementById("catalog-section").scrollIntoView({ behavior: "smooth" });
      });
    });

    // Search
    document.getElementById("search-input").addEventListener("input", (e) => {
      state.search = e.target.value;
      renderBooks();
    });

    document.getElementById("reset-filters-btn").addEventListener("click", () => {
      state.search = "";
      document.getElementById("search-input").value = "";
      setFilter("all", true);
    });

    // Delegated Clicks (Categories jump, Cover Flip, PDF Format, Modal, Quick Add)
    document.addEventListener("click", (e) => {
      const clearCat = e.target.closest("[data-clear-category]");
      if (clearCat) {
        state.selectedCategory = null;
        renderBooks();
        document.getElementById("categories-section").scrollIntoView({ behavior: "smooth" });
        return;
      }

      const jumpCat = e.target.closest("[data-jump-category]");
      if (jumpCat) {
        jumpToCategoryBox(jumpCat.dataset.jumpCategory);
        return;
      }

      const scrollTopBtn = e.target.closest("[data-scroll-top]");
      if (scrollTopBtn) {
        document.getElementById("categories-section").scrollIntoView({ behavior: "smooth" });
        return;
      }

      const fillChip = e.target.closest("[data-fill-input]");
      if (fillChip) {
        const inputEl = document.getElementById(fillChip.dataset.fillInput);
        if (inputEl) {
          inputEl.value = fillChip.dataset.fillValue;
          inputEl.dispatchEvent(new Event("input"));
          inputEl.focus();
        }
        return;
      }

      const addInCatBtn = e.target.closest("[data-add-in-category]");
      if (addInCatBtn && state.isAdminUnlocked) {
        openAdminModalWithCategory(addInCatBtn.dataset.addInCategory);
        return;
      }

      const target = e.target.closest("[data-action]");
      if (!target) return;

      const action = target.dataset.action;
      const id = target.dataset.id;
      const book = state.books.find((b) => b.id === id);
      if (!book) return;

      if (action === "flip-cover") {
        const current = state.coverSideById[id] || "front";
        state.coverSideById[id] = current === "front" ? "back" : "front";
        renderBooks();
      } else if (action === "set-cover") {
        state.coverSideById[id] = target.dataset.side;
        renderBooks();
      } else if (action === "set-format") {
        state.formatById[id] = target.dataset.format;
        renderBooks();
        if (state.modalBookId === id) renderBookModal();
      } else if (action === "open-modal") {
        state.modalBookId = id;
        renderBookModal();
      } else if (action === "share-book") {
        shareBook(book);
      }
    });

    // Book Detail Modal Close
    document.getElementById("close-book-modal").addEventListener("click", () => {
      state.modalBookId = null;
      renderBookModal();
    });
    document.getElementById("book-modal").addEventListener("click", (e) => {
      if (e.target.id === "book-modal") {
        state.modalBookId = null;
        renderBookModal();
      }
    });

    // Admin Modal Controls (Discreet Admin-only trigger: 3 taps on secret mark, #admin URL, or Ctrl+Shift+A)
    const adminModal = document.getElementById("admin-modal");
    let secretTapCount = 0;
    let secretTapTimer = null;
    document.getElementById("open-admin-btn").addEventListener("click", () => {
      if (state.isAdminUnlocked) {
        openAdminModalWithCategory();
        return;
      }
      secretTapCount += 1;
      window.clearTimeout(secretTapTimer);
      if (secretTapCount >= 3) {
        secretTapCount = 0;
        openAdminModalWithCategory();
      } else {
        secretTapTimer = window.setTimeout(() => {
          secretTapCount = 0;
        }, 1200);
      }
    });
    document.getElementById("floating-open-admin-btn").addEventListener("click", () => openAdminModalWithCategory());
    document.getElementById("close-admin-modal").addEventListener("click", () => {
      adminModal.classList.add("hidden");
    });
    adminModal.addEventListener("click", (e) => {
      if (e.target.id === "admin-modal") {
        adminModal.classList.add("hidden");
      }
    });

    document.getElementById("admin-pin-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const entered = document.getElementById("admin-pin-input").value.trim();
      const expected = String(CONFIG.adminPin || "7736");
      if (entered === expected) {
        state.isAdminUnlocked = true;
        syncAdminModalView();
        renderBooks();
      } else {
        document.getElementById("admin-pin-error").classList.remove("hidden");
        document.getElementById("admin-pin-input").select();
      }
    });

    const lockAdmin = () => {
      state.isAdminUnlocked = false;
      adminModal.classList.add("hidden");
      syncAdminModalView();
      renderBooks();
    };
    document.getElementById("lock-admin-btn").addEventListener("click", lockAdmin);
    document.getElementById("floating-lock-admin-btn").addEventListener("click", lockAdmin);

    // Live title & author suggestion chips
    ["form-title-ml", "form-title-en", "form-author-ml", "form-author-en"].forEach((id) => {
      document.getElementById(id).addEventListener("input", refreshFormSuggestions);
    });

    document.getElementById("form-category").addEventListener("change", (e) => {
      if (e.target.value === "free-books" && !document.getElementById("form-book-id").value) {
        document.getElementById("form-price").value = 0;
      }
    });

    document.getElementById("form-has-pdf").addEventListener("change", (e) => {
      document.getElementById("pdf-price-field").classList.toggle("hidden", !e.target.checked);
    });

    document.getElementById("cancel-edit-btn").addEventListener("click", resetBookForm);

    document.getElementById("book-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const existingId = document.getElementById("form-book-id").value;
      const categoryId = document.getElementById("form-category").value;
      const titleMl = document.getElementById("form-title-ml").value.trim();
      const titleEn = document.getElementById("form-title-en").value.trim();
      const price = Number(document.getElementById("form-price").value);
      const offerRaw = document.getElementById("form-offer-price").value;
      const offerPrice = offerRaw ? Number(offerRaw) : null;
      const hasPdf = document.getElementById("form-has-pdf").checked;
      const pdfRaw = document.getElementById("form-pdf-price").value;
      const pdfPrice = hasPdf && pdfRaw !== "" ? Number(pdfRaw) : null;

      const uploadedFront = await readFileAsDataUrl(document.getElementById("form-front-file"));
      const uploadedBack = await readFileAsDataUrl(document.getElementById("form-back-file"));
      const frontUrl = uploadedFront || document.getElementById("form-front-url").value.trim();
      const backUrl = uploadedBack || document.getElementById("form-back-url").value.trim();

      const newBookObj = {
        id: existingId || `sha-${Date.now()}`,
        categoryId: categoryId,
        titleMl: titleMl,
        titleEn: titleEn || titleMl,
        authorMl: document.getElementById("form-author-ml").value.trim() || CONFIG.name,
        authorEn: document.getElementById("form-author-en").value.trim() || CONFIG.name,
        status: document.getElementById("form-status").value,
        releaseNoteMl: document.getElementById("form-release-note").value.trim(),
        releaseNoteEn: document.getElementById("form-release-note").value.trim(),
        price: price,
        offerPrice: offerPrice,
        hasPdf: hasPdf,
        pdfPrice: pdfPrice,
        frontCover: frontUrl || createFallbackCover(titleMl || titleEn, "front"),
        backCover: backUrl || createFallbackCover(titleMl || titleEn, "back"),
        descriptionMl: document.getElementById("form-desc-ml").value.trim(),
        descriptionEn: document.getElementById("form-desc-ml").value.trim()
      };

      if (existingId) {
        const idx = state.books.findIndex((b) => b.id === existingId);
        if (idx !== -1) {
          state.books[idx] = { ...state.books[idx], ...newBookObj };
        }
      } else {
        state.books.unshift(newBookObj);
      }

      await saveBooks();
      resetBookForm();
      renderAdminList();
      renderBooks();
      showAdminToast(existingId ? t("updatedReadyNext") : t("savedReadyNext"));
      document.getElementById("form-category").focus();
    });

    document.getElementById("admin-books-list").addEventListener("click", async (e) => {
      const editBtn = e.target.closest("[data-admin-edit]");
      if (editBtn) {
        const book = state.books.find((b) => b.id === editBtn.dataset.adminEdit);
        if (book) populateBookForm(book);
        return;
      }

      const delBtn = e.target.closest("[data-admin-delete]");
      if (delBtn) {
        if (!window.confirm(t("confirmDelete"))) return;
        state.books = state.books.filter((b) => b.id !== delBtn.dataset.adminDelete);
        await saveBooks();
        renderAdminList();
        renderBooks();
      }
    });

    document.getElementById("export-data-btn").addEventListener("click", exportBooksDataJs);

    document.getElementById("reset-catalog-btn").addEventListener("click", async () => {
      if (!window.confirm(t("confirmReset"))) return;
      localStorage.removeItem(STORAGE_KEY);
      await clearBooksFromIdb();
      state.books = JSON.parse(JSON.stringify(window.INITIAL_BOOKS || []));
      resetBookForm();
      renderAdminList();
      renderBooks();
    });

    // Escape closes open modals; Ctrl+Shift+A opens Admin
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "a") {
        e.preventDefault();
        openAdminModalWithCategory();
        return;
      }
      if (e.key === "Escape") {
        if (state.modalBookId) {
          state.modalBookId = null;
          renderBookModal();
        }
        adminModal.classList.add("hidden");
      }
    });
  }

  function checkAdminUrlTrigger() {
    try {
      const hasHash = window.location.hash === "#admin";
      const hasParam = new URLSearchParams(window.location.search).get("admin") === "1";
      if (hasHash || hasParam) {
        openAdminModalWithCategory();
      }
    } catch (e) {}
  }

  function openSharedBookFromUrl() {
    try {
      const bookParam = new URLSearchParams(window.location.search).get("book");
      if (bookParam && state.books.some((b) => b.id === bookParam)) {
        state.modalBookId = bookParam;
        renderBookModal();
      }
    } catch (e) {}
  }

  async function init() {
    const sourceUpdated = isSourceUpdated();
    updateStaticTranslations();
    populateCategorySelect();
    bindEvents();
    renderBooks();

    if (sourceUpdated) {
      state.books = JSON.parse(JSON.stringify(window.INITIAL_BOOKS || []));
      await saveBooks();
      renderBooks();
      openSharedBookFromUrl();
      checkAdminUrlTrigger();
      return;
    }

    const idbBooks = await loadBooksFromIdb();
    if (Array.isArray(idbBooks)) {
      state.books = idbBooks;
      renderBooks();
      if (state.isAdminUnlocked) {
        refreshFormSuggestions();
        renderAdminList();
      }
    } else if (state.books.length > 0) {
      await saveBooks();
    }
    openSharedBookFromUrl();
    checkAdminUrlTrigger();
  }

  init();
})();
