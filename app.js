(function () {
  "use strict";

  let tools = [];
  let filtered = [];
  let currentView = "cards";

  const searchInput = document.getElementById("search");
  const categoryFilter = document.getElementById("category-filter");
  const cardsContainer = document.getElementById("cards-container");
  const gridBody = document.getElementById("grid-body");
  const cardsView = document.getElementById("cards-view");
  const gridView = document.getElementById("grid-view");
  const viewCardsBtn = document.getElementById("view-cards");
  const viewGridBtn = document.getElementById("view-grid");
  const resultCount = document.getElementById("result-count");
  const emptyState = document.getElementById("empty-state");

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str == null ? "" : String(str);
    return div.innerHTML;
  }

  function domainOnly(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch {
      return url;
    }
  }

  function loadData() {
    return fetch("data/tools.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load data/tools.json");
        return res.json();
      })
      .then((data) => {
        tools = data;
        populateCategoryFilter();
        applyFilters();
      })
      .catch((err) => {
        cardsContainer.innerHTML =
          '<p style="color:var(--text-muted)">Could not load tool data (' +
          escapeHtml(err.message) +
          "). If you're viewing this file directly (file://), run a local server instead, e.g. <code>python3 -m http.server</code>.</p>";
      });
  }

  function populateCategoryFilter() {
    const categories = Array.from(new Set(tools.map((t) => t.category).filter(Boolean))).sort();
    categories.forEach((cat) => {
      const opt = document.createElement("option");
      opt.value = cat;
      opt.textContent = cat;
      categoryFilter.appendChild(opt);
    });
  }

  function matchesSearch(tool, query) {
    if (!query) return true;
    const haystack = [
      tool.name,
      tool.domain,
      tool.slogan,
      tool.target,
      tool.specification,
      tool.category,
      Array.isArray(tool.productStack) ? tool.productStack.join(" ") : "",
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query.toLowerCase());
  }

  function applyFilters() {
    const query = searchInput.value.trim();
    const category = categoryFilter.value;
    filtered = tools.filter((t) => {
      const catMatch = !category || t.category === category;
      return catMatch && matchesSearch(t, query);
    });
    render();
  }

  function render() {
    resultCount.textContent =
      filtered.length === tools.length
        ? tools.length + " tools"
        : "Showing " + filtered.length + " of " + tools.length + " tools";

    emptyState.hidden = filtered.length !== 0;

    if (currentView === "cards") {
      renderCards();
    } else {
      renderGrid();
    }
  }

  function renderCards() {
    if (filtered.length === 0) {
      cardsContainer.innerHTML = "";
      return;
    }
    cardsContainer.innerHTML = filtered
      .map((t) => {
        const stack = Array.isArray(t.productStack)
          ? t.productStack.map((s) => '<span class="stack-item">' + escapeHtml(s) + "</span>").join("")
          : "";
        return (
          '<article class="card">' +
          '<div class="card-head">' +
          '<div>' +
          '<h2 class="card-title"><a href="' +
          escapeHtml(t.website) +
          '" target="_blank" rel="noopener">' +
          escapeHtml(t.name) +
          "</a></h2>" +
          '<div class="card-domain">' +
          escapeHtml(t.domain) +
          "</div>" +
          "</div>" +
          '<span class="chip">' +
          escapeHtml(t.category || "Uncategorized") +
          "</span>" +
          "</div>" +
          (t.slogan ? '<p class="card-slogan">“' + escapeHtml(t.slogan) + '”</p>' : "") +
          '<div class="card-field"><span class="label">Target market</span>' +
          escapeHtml(t.target) +
          "</div>" +
          '<div class="card-field"><span class="label">Value proposition</span>' +
          escapeHtml(t.specification) +
          "</div>" +
          '<div class="card-field"><span class="label">Pricing</span>' +
          escapeHtml(t.pricing) +
          "</div>" +
          '<div class="card-field"><span class="label">Product stack</span><div class="stack-list">' +
          stack +
          "</div></div>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderGrid() {
    if (filtered.length === 0) {
      gridBody.innerHTML = "";
      return;
    }
    gridBody.innerHTML = filtered
      .map((t) => {
        const stack = Array.isArray(t.productStack) ? t.productStack.join(", ") : "";
        return (
          "<tr>" +
          '<td class="sticky-col grid-tool-name"><a href="' +
          escapeHtml(t.website) +
          '" target="_blank" rel="noopener">' +
          escapeHtml(t.name) +
          "</a></td>" +
          "<td>" +
          escapeHtml(t.category || "") +
          "</td>" +
          "<td>" +
          escapeHtml(t.slogan) +
          "</td>" +
          "<td>" +
          escapeHtml(t.pricing) +
          "</td>" +
          "<td>" +
          escapeHtml(t.target) +
          "</td>" +
          "<td>" +
          escapeHtml(t.specification) +
          "</td>" +
          "<td>" +
          escapeHtml(stack) +
          "</td>" +
          "</tr>"
        );
      })
      .join("");
  }

  function setView(view) {
    currentView = view;
    const isCards = view === "cards";
    cardsView.hidden = !isCards;
    gridView.hidden = isCards;
    viewCardsBtn.classList.toggle("active", isCards);
    viewGridBtn.classList.toggle("active", !isCards);
    viewCardsBtn.setAttribute("aria-selected", String(isCards));
    viewGridBtn.setAttribute("aria-selected", String(!isCards));
    render();
  }

  searchInput.addEventListener("input", applyFilters);
  categoryFilter.addEventListener("change", applyFilters);
  viewCardsBtn.addEventListener("click", () => setView("cards"));
  viewGridBtn.addEventListener("click", () => setView("grid"));

  loadData();
})();
