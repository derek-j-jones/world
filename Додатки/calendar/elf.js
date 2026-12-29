(function () {
    const ELF_SEASONS = [
        { id: 1, name: "Ноктурніс (Зима)", color: "#7BADE2", days: 61, note: "Починається із зимового сонцестояння" },
        { id: 2, name: "Приморіс (Холодна Весна)", color: "#26CEAA", days: 61, note: "Перехідний сезон" },
        { id: 3, name: "Люцентіс (Тепла Весна)", color: "#98E8C1", days: 61, note: "Перехідний сезон" },
        { id: 4, name: "Солентіс (Літо)", color: "#F2C94C", days: 61, note: "Починається із літнього сонцестояння" },
        { id: 5, name: "Віндеміор (Тепла Осінь)", color: "#F2994A", days: 61, note: "Перехідний сезон" },
        { id: 6, name: "Венторіс (Холодна Осінь)", color: "#A27BE2", days: 61, note: "Перехідний сезон" }
    ];

    window.CALENDAR_ORDER.push("elf");
    window.CALENDAR_MODULES.elf = {
        id: "elf",
        label: "Ельфійський календар",
        title: "Ельфійський календар",
        subtitle: "Колообіг 6 сезонів по 61 дню • Відлік за Квартами",

        render(container, h) {
            container.innerHTML = `
                <div class="cal-controls">
                    <label>
                        Тип року у Кварті:
                        <select id="zlamYear">
                            <option value="base">Базові роки 1–3 (366 днів)</option>
                            <option value="correction">Рік 4 — Коригуючий (363 дні)</option>
                        </select>
                    </label>

                    <label id="transitionWrapper" style="display: none;">
                        3-й пропущений день перед сезоном:
                        <select id="transitionSeason">
                            <option value="2">Приморіс (Холодна Весна)</option>
                            <option value="3">Люцентіс (Тепла Весна)</option>
                            <option value="5">Віндеміор (Тепла Осінь)</option>
                            <option value="6">Венторіс (Холодна Осінь)</option>
                        </select>
                    </label>

                    <div class="cal-stats">
                        Днів у році: <strong id="totalDaysCount">366</strong>
                    </div>
                </div>

                <div class="wheel-section">
                    <svg id="seasonWheel" class="wheel-svg" viewBox="-120 -120 240 240"></svg>
                    <div class="wheel-legend" id="wheelLegend"></div>
                </div>

                <div class="seasons-grid" id="elfCalendar"></div>

                <div class="liner" style="margin: 26px 0; color: #ccc; font-size: 0.92em;">
                    <strong>Корекція Кварти:</strong> кожен 4-й рік втрачає 3 дні (перед зимовим та літнім сонцестоянням і перед обраним перехідним сезоном), щоб середня тривалість становила 365,25 дня. Якорі <code>21-12</code> (Ноктурніс, день 1) та <code>21-06</code> (Солентіс, день 1) зафіксовані.
                </div>
            `;

            const zlamSelect = container.querySelector("#zlamYear");
            const transitionWrapper = container.querySelector("#transitionWrapper");
            const transitionSelect = container.querySelector("#transitionSeason");
            const totalDaysCount = container.querySelector("#totalDaysCount");
            const elfCalendarEl = container.querySelector("#elfCalendar");
            const wheelSvg = container.querySelector("#seasonWheel");
            const wheelLegend = container.querySelector("#wheelLegend");

            function gregorianToElf(date, isCorrection) {
                const y = date.getFullYear();
                const winPrev = new Date(y - 1, 11, 21);
                const sumCur = new Date(y, 5, 21);
                const winCur = new Date(y, 11, 21);
                const sumNext = new Date(y + 1, 5, 21);
                const half1Total = isCorrection ? 182 : 183;
                const half2Total = isCorrection ? 181 : 183;

                let seasonIdx = 0;
                let dayInSeason = 1;

                if (date >= winPrev && date < sumCur) {
                    const span = h.daysBetweenUtc(winPrev, sumCur);
                    const idx = Math.min(half1Total - 1, Math.max(0, Math.floor((h.daysBetweenUtc(winPrev, date) / span) * half1Total)));
                    seasonIdx = Math.min(2, Math.floor(idx / 61));
                    dayInSeason = (idx % 61) + 1;
                } else if (date >= sumCur && date < winCur) {
                    const span = h.daysBetweenUtc(sumCur, winCur);
                    const idx = Math.min(half2Total - 1, Math.max(0, Math.floor((h.daysBetweenUtc(sumCur, date) / span) * half2Total)));
                    seasonIdx = 3 + Math.min(2, Math.floor(idx / 61));
                    dayInSeason = (idx % 61) + 1;
                } else {
                    const span = h.daysBetweenUtc(winCur, sumNext);
                    const idx = Math.min(half1Total - 1, Math.max(0, Math.floor((h.daysBetweenUtc(winCur, date) / span) * half1Total)));
                    seasonIdx = Math.min(2, Math.floor(idx / 61));
                    dayInSeason = (idx % 61) + 1;
                }
                return { season: ELF_SEASONS[seasonIdx], day: dayInSeason };
            }

            function elfDayToDdMm(seasonId, day, isCorrection) {
                const year = 2026;
                const winPrev = new Date(year - 1, 11, 21);
                const sumCur = new Date(year, 5, 21);
                const winCur = new Date(year, 11, 21);

                if (seasonId <= 3) {
                    const half1Total = isCorrection ? 182 : 183;
                    const idx = Math.min(half1Total - 1, (seasonId - 1) * 61 + (day - 1));
                    const span = h.daysBetweenUtc(winPrev, sumCur);
                    const offset = Math.round((idx / half1Total) * span);
                    return h.formatDdMm(new Date(Date.UTC(year - 1, 11, 21 + offset)));
                } else {
                    const half2Total = isCorrection ? 181 : 183;
                    const idx = Math.min(half2Total - 1, (seasonId - 4) * 61 + (day - 1));
                    const span = h.daysBetweenUtc(sumCur, winCur);
                    const offset = Math.round((idx / half2Total) * span);
                    return h.formatDdMm(new Date(Date.UTC(year, 5, 21 + offset)));
                }
            }

            function getDroppedDays() {
                if (zlamSelect.value !== "correction") return new Set();
                const dropped = new Set(["6-61", "3-61"]);
                const tSeason = parseInt(transitionSelect.value, 10);
                const prevSeasonId = tSeason === 1 ? 6 : tSeason - 1;
                dropped.add(`${prevSeasonId}-61`);
                return dropped;
            }

            function renderWheel() {
                wheelSvg.innerHTML = "";
                wheelLegend.innerHTML = "";
                const r = 100, innerR = 45, sliceAngle = (2 * Math.PI) / 6;

                ELF_SEASONS.forEach((season, i) => {
                    const start = i * sliceAngle - Math.PI / 2;
                    const end = start + sliceAngle;
                    const x1 = r * Math.cos(start), y1 = r * Math.sin(start);
                    const x2 = r * Math.cos(end), y2 = r * Math.sin(end);
                    const ix1 = innerR * Math.cos(end), iy1 = innerR * Math.sin(end);
                    const ix2 = innerR * Math.cos(start), iy2 = innerR * Math.sin(start);

                    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
                    path.setAttribute("d", `M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} L ${ix1} ${iy1} A ${innerR} ${innerR} 0 0 0 ${ix2} ${iy2} Z`);
                    path.setAttribute("fill", season.color);
                    path.setAttribute("stroke", "#1A1A1A");
                    path.setAttribute("stroke-width", "3");
                    path.classList.add("wheel-slice");
                    path.onclick = () => container.querySelector(`#season-card-${season.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
                    wheelSvg.appendChild(path);

                    const item = document.createElement("div");
                    item.className = "legend-item";
                    item.innerHTML = `<span class="legend-dot" style="background:${season.color}"></span>
                        <div><strong>${season.id}. ${season.name}</strong><br><small style="color:#aaa">${season.note}</small></div>`;
                    item.onclick = () => container.querySelector(`#season-card-${season.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
                    wheelLegend.appendChild(item);
                });

                const centerText = document.createElementNS("http://www.w3.org/2000/svg", "text");
                centerText.setAttribute("x", "0");
                centerText.setAttribute("y", "4");
                centerText.setAttribute("text-anchor", "middle");
                centerText.setAttribute("fill", "#fff");
                centerText.setAttribute("font-size", "11");
                centerText.textContent = "Кварта";
                wheelSvg.appendChild(centerText);
            }

            function renderGrid() {
                const isCorrection = zlamSelect.value === "correction";
                transitionWrapper.style.display = isCorrection ? "flex" : "none";
                const dropped = getDroppedDays();
                totalDaysCount.textContent = isCorrection ? "363" : "366";

                elfCalendarEl.innerHTML = "";
                ELF_SEASONS.forEach((season) => {
                    const card = document.createElement("div");
                    card.className = "season-card";
                    card.id = `season-card-${season.id}`;
                    card.style.setProperty("--accent", season.color);
                    const activeDays = dropped.has(`${season.id}-61`) ? 60 : 61;

                    card.innerHTML = `<div class="season-header">
                        <h3 style="color:${season.color}">${season.id}. ${season.name}</h3>
                        <span class="season-meta">${activeDays} дн.</span>
                    </div>`;

                    const grid = document.createElement("div");
                    grid.className = "days-grid";

                    for (let d = 1; d <= season.days; d++) {
                        const key = `${season.id}-${d}`;
                        const cell = document.createElement("div");
                        cell.className = "day-cell";
                        cell.textContent = d;

                        if (dropped.has(key)) {
                            cell.classList.add("dropped");
                        } else {
                            if ((season.id === 1 && d === 1) || (season.id === 4 && d === 1)) {
                                cell.classList.add("solstice");
                            }
                            const ddmm = elfDayToDdMm(season.id, d, isCorrection);
                            const ev = h.findEvent("elf", key, ddmm);
                            if (ev) {
                                cell.classList.add("has-event");
                                cell.style.setProperty("--accent", season.color);
                                cell.style.setProperty("--event-bg", h.hexToRgba(season.color, 0.25));
                                cell.title = ev.title;
                                cell.onclick = () => h.openDateModal(`${season.name} • День ${d}`, season.color, ev);
                            }
                        }
                        grid.appendChild(cell);
                    }

                    card.appendChild(grid);
                    elfCalendarEl.appendChild(card);
                });

                h.renderRealCalendar({
                    title: "Приклад відповідності реальному календарю (Ельфійський)",
                    desc: "Якорі: 21 грудня — Ноктурніс (день 1), 21 червня — Солентіс (день 1). Наведіть курсор на дату для перегляду аналога.",
                    getDayInfo(cur, ddmm) {
                        const { season, day } = gregorianToElf(cur, isCorrection);
                        return { color: season.color, tooltip: `${ddmm} → ${season.name}, день ${day}` };
                    }
                });
            }

            zlamSelect.addEventListener("change", renderGrid);
            transitionSelect.addEventListener("change", renderGrid);

            renderWheel();
            renderGrid();
        }
    };
})();