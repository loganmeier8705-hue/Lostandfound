/* Logan Meier | Browse items search and tag filters */
const cards = [...document.querySelectorAll("#item-results .item-card")];
const search = document.getElementById("item-search");
const options = document.getElementById("tag-options");
const count = document.getElementById("results-count");
const empty = document.getElementById("no-results");

// The labeled checkboxes are in items.html so the layout is ready immediately
function filterItems() {
    // Every search word must appear somewhere in the item card
    const words = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const selected = [...options.querySelectorAll("input:checked")].map((input) => input.value);
    let shown = 0;

    cards.forEach((card) => {
        const text = card.textContent.toLowerCase();
        const itemTags = card.dataset.tags.split("|");
        const matchesSearch = words.every((word) => text.includes(word));
        const matchesTags = selected.length === 0 || selected.some((tag) => itemTags.includes(tag));
        card.hidden = !(matchesSearch && matchesTags);
        if (!card.hidden) shown++;
    });

    count.textContent = `${shown} of ${cards.length} items shown`;
    empty.hidden = shown !== 0;
}

search.addEventListener("input", filterItems);
options.addEventListener("change", filterItems);
document.getElementById("clear-filters").addEventListener("click", () => {
    search.value = "";
    options.querySelectorAll("input").forEach((input) => (input.checked = false));
    filterItems();
    search.focus();
});

// Show the initial result count
filterItems();
