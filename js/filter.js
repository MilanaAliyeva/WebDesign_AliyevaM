document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("exhibition-filter");
    const cards = Array.from(document.querySelectorAll(".exhibition-card"));
    const dateFrom = document.getElementById("date-from");
    const dateTo = document.getElementById("date-to");
    const search = document.getElementById("catalog-search");
    const status = document.getElementById("filter-status");

    if (!form || cards.length === 0 || !status) return;

    function getCheckedValues(name) {
        return Array.from(form.querySelectorAll(`input[name="${name}"]:checked`))
            .map(input => input.value);
    }

    function getMatchingCards() {
        const from = dateFrom.value;
        const to = dateTo.value;

        if (from && to && from > to) {
            return { error: "Дата окончания не может быть раньше даты начала.", matches: [] };
        }

        const directions = getCheckedValues("direction");
        const districts = getCheckedValues("district");
        const prices = getCheckedValues("price");
        const query = search ? search.value.trim().toLocaleLowerCase("ru") : "";

        const matches = cards.filter(card => {
            const cardDirections = (card.dataset.direction || "").split(/\s+/);
            const cardDistrict = card.dataset.district || "";
            const cardPrice = card.dataset.price || "";
            const cardStart = card.dataset.start || "";
            const cardEnd = card.dataset.end || "";
            const searchableText = card.textContent.toLocaleLowerCase("ru");

            const directionMatch = !directions.length || directions.some(value => cardDirections.includes(value));
            const districtMatch = !districts.length || districts.includes(cardDistrict);
            const priceMatch = !prices.length || prices.includes(cardPrice);
            const dateMatch = (!from || cardEnd >= from) && (!to || cardStart <= to);
            const searchMatch = !query || searchableText.includes(query);

            return directionMatch && districtMatch && priceMatch && dateMatch && searchMatch;
        });

        return { error: "", matches };
    }

    function updatePreview() {
        const result = getMatchingCards();
        status.hidden = false;

        if (result.error) {
            status.textContent = result.error;
            status.dataset.state = "error";
            return;
        }

        status.dataset.state = "preview";
        status.textContent = `Подходит выставок: ${result.matches.length}. Нажмите «Применить», чтобы показать результат.`;
    }

    function applyFilters(event) {
        event.preventDefault();
        const result = getMatchingCards();
        status.hidden = false;

        if (result.error) {
            status.textContent = result.error;
            status.dataset.state = "error";
            dateTo.focus();
            return;
        }

        const matchingCards = new Set(result.matches);
        cards.forEach(card => {
            card.hidden = !matchingCards.has(card);
        });

        status.dataset.state = "applied";
        status.textContent = result.matches.length
            ? `Найдено выставок: ${result.matches.length}`
            : "По выбранным параметрам выставки не найдены.";
    }

    form.addEventListener("input", updatePreview);
    form.addEventListener("change", updatePreview);
    form.addEventListener("submit", applyFilters);
    if (search) search.addEventListener("input", updatePreview);

    dateFrom.addEventListener("change", function () {
        dateTo.min = dateFrom.value;
        updatePreview();
    });
    dateTo.addEventListener("change", function () {
        dateFrom.max = dateTo.value;
        updatePreview();
    });

    status.hidden = false;
    status.dataset.state = "preview";
    status.textContent = `Всего выставок: ${cards.length}. Настройте фильтры и нажмите «Применить».`;
});
