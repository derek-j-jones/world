(function () {
    const KVIHAN_MONTHS = [
        { num: 1, ua: "Чонволь", kr: "정월", days: 30, season: "spring" },
        { num: 2, ua: "Іволь", kr: "이월", days: 29, season: "spring" },
        { num: 3, ua: "Самволь", kr: "삼월", days: 30, season: "spring" },
        { num: 4, ua: "Саволь", kr: "사월", days: 29, season: "summer" },
        { num: 5, ua: "Оволь", kr: "오월", days: 30, season: "summer" },
        { num: 6, ua: "Юволь", kr: "유월", days: 29, season: "summer" },
        { num: 7, ua: "Чхільволь", kr: "칠월", days: 30, season: "autumn" },
        { num: 8, ua: "Пхальволь", kr: "팔월", days: 29, season: "autumn" },
        { num: 9, ua: "Куволь", kr: "구월", days: 30, season: "autumn" },
        { num: 10, ua: "Щіволь", kr: "시월", days: 29, season: "winter" },
        { num: 11, ua: "Щібірволь", kr: "십일월", days: 30, season: "winter" },
        { num: 12, ua: "Щібіволь", kr: "십이월", days: 29, season: "winter" }
    ];

    const SEASON_COLORS = {
        spring: "#2ECC71",
        summer: "#F4C430",
        autumn: "#E05A47",
        winter: "#4E79FF",
        leap: "#C084FC"
    };

    const FOUR_YEAR_CYCLE = [
        { cycleYear: 1, label: "Рік 1 • Зсув -0 дн.", anchorMonth: 1, anchorDay: 17, anchorLabel: "17-02", isLeap: false, leapAfter: 3, note: "Опорний старт циклу. 12 місяців (354 дні)." },
        { cycleYear: 2, label: "Рік 2 • Зсув -11 дн.", anchorMonth: 1, anchorDay: 6, anchorLabel: "06-02", isLeap: false, leapAfter: 3, note: "Початок року зміщується раніше; спільні дати їдуть по сітці." },
        { cycleYear: 3, label: "Рік 3 • Зсув -22 дн.", anchorMonth: 0, anchorDay: 26, anchorLabel: "26-01", isLeap: false, leapAfter: 3, note: "Третій ранній старт перед компенсацією." },
        { cycleYear: 4, label: "Рік 4 • Компенсація (윤)", anchorMonth: 0, anchorDay: 15, anchorLabel: "15-01", isLeap: true, leapAfter: 3, note: "Вставний місяць 윤 (13 місяців, 383 дні) вирівнює цикл." }
    ];

    function buildMonths(isLeap, leapAfterMonth) {
        const list = [];
        for (const m of KVIHAN_MONTHS) {
            list.push({
                ...m,
                isLeapMonth: false,
                keyPrefix: `m${m.num}`,
                heading: `${m.num}. ${m.ua} (${m.kr})`,
                title: `${m.ua} (${m.kr})`,
                color: SEASON_COLORS[m.season]
            });

            if (isLeap && m.num === leapAfterMonth) {
                list.push({
                    ...m,
                    isLeapMonth: true,
                    keyPrefix: `intercalary-${m.num}`,
                    heading: `${m.num}*. Юн ${m.ua} (윤 ${m.kr}) <span class="leap-badge">윤</span>`,
                    title: `Юн ${m.ua} (윤 ${m.kr})`,
                    days: 29,
                    color: SEASON_COLORS.leap
                });
            }
        }
        return list;
    }

    function collectSlotEvents(calendarId, key, ddmmList, h) {
        const globalEvents = window.GLOBAL_EVENTS || {};
        const localMap = (window.BY_CALENDAR && window.BY_CALENDAR[calendarId]) || {};
        const entries = [];

        if (localMap[key]) {
            entries.push({ source: "local", ddmm: ddmmList[0] || "", ev: localMap[key] });
        }

        const seen = new Set(entries.map((e) => `${e.ddmm}|${e.ev.title}`));
        for (const ddmm of ddmmList) {
            const ev = globalEvents[ddmm];
            if (!ev) continue;
            const sig = `${ddmm}|${ev.title}`;
            if (seen.has(sig)) continue;
            seen.add(sig);
            entries.push({ source: "global", ddmm, ev });
        }

        if (entries.length === 0 && ddmmList.length === 0) {
            const fallback = h.findEvent(calendarId, key, "");
            if (fallback) entries.push({ source: "local", ddmm: "", ev: fallback });
        }

        return entries;
    }

    function openCombinedModal(h, headerLabel, color, entries) {
        if (entries.length === 1) {
            const single = entries[0];
            const label = single.ddmm ? `${headerLabel} • ${single.ddmm}` : headerLabel;
            h.openDateModal(label, color, single.ev);
            return;
        }

        const combinedBody = entries
            .map((item) => {
                const dateTag = item.ddmm ? `<strong>[${item.ddmm}]</strong> ` : "";
                return `<p>${dateTag}<strong>${item.ev.title}</strong>${item.ev.desc ? `<br>${item.ev.desc}` : ""}</p>`;
            })
            .join("<hr style='border:0;border-top:1px solid #383838;margin:10px 0;'>");

        const firstLink = entries.find((e) => e.ev.link)?.ev;
        h.openDateModal(`${headerLabel} • ${entries.length} події`, color, {
            title: "Кілька узгоджених подій у цьому дні",
            desc: combinedBody,
            link: firstLink?.link,
            linkText: firstLink?.linkText
        });
    }

    function buildContinuousMapping(yearCfg, months, h) {
        const year = 2026;
        const startUtc = Date.UTC(year, yearCfg.anchorMonth, yearCfg.anchorDay);

        const slots = [];
        for (const m of months) {
            for (let d = 1; d <= m.days; d++) {
                slots.push({ month: m, day: d, key: `${m.keyPrefix}-${d}` });
            }
        }

        const dateToSlot = new Map();
        const slotToDates = new Map();

        for (let i = 0; i < slots.length; i++) {
            const dt = new Date(startUtc + i * 86400000);
            const ddmm = h.formatDdMm(dt);
            const slot = slots[i];
            if (!dateToSlot.has(ddmm)) dateToSlot.set(ddmm, slot);
            const list = slotToDates.get(slot.key) || [];
            if (!list.includes(ddmm)) list.push(ddmm);
            slotToDates.set(slot.key, list);
        }

        // Опорні дати з GLOBAL_EVENTS, що не потрапили в суцільне вікно, стикуємо до найближчого слоту без втрат
        const globalEvents = window.GLOBAL_EVENTS || {};
        for (const ddmm of Object.keys(globalEvents)) {
            if (dateToSlot.has(ddmm)) continue;
            const [dd, mm] = ddmm.split("-").map(Number);
            const targetUtc = Date.UTC(year, mm - 1, dd);
            let bestIdx = 0;
            let bestDiff = Infinity;
            for (let i = 0; i < slots.length; i++) {
                const dt = new Date(startUtc + i * 86400000);
                const diff = Math.abs(targetUtc - dt.getTime());
                if (diff < bestDiff) {
                    bestDiff = diff;
                    bestIdx = i;
                }
            }
            const slot = slots[bestIdx];
            dateToSlot.set(ddmm, slot);
            const list = slotToDates.get(slot.key) || [];
            if (!list.includes(ddmm)) list.push(ddmm);
            slotToDates.set(slot.key, list);
        }

        return { dateToSlot, slotToDates, totalDays: slots.length };
    }

    window.CALENDAR_ORDER.push("kvihan");
    window.CALENDAR_MODULES.kvihan = {
        id: "kvihan",
        label: "Календар квіханів",
        title: "Календар квіханів",
        subtitle: "Суцільний 4-річний цикл • Зсув старту щороку та компенсація вставним місяцем 윤",

        render(container, h) {
            container.innerHTML = `
                <div class="cal-controls">
                    <label>
                        Рік циклу:
                        <select id="kvihanCycleYear">
                            ${FOUR_YEAR_CYCLE.map((y) => `<option value="${y.cycleYear}">${y.label} (старт ${y.anchorLabel})</option>`).join("")}
                        </select>
                    </label>

                    <label id="kvihanLeapWrapper" style="display: none;">
                        Вставний місяць після:
                        <select id="kvihanLeapAfter">
                            ${KVIHAN_MONTHS.map((m) => `<option value="${m.num}" ${m.num === 3 ? "selected" : ""}>${m.num}. ${m.ua} (${m.kr})</option>`).join("")}
                        </select>
                    </label>

                    <div class="cal-stats">
                        Днів у році: <strong id="kvihanTotalDays">354</strong>
                    </div>
                </div>

                <div class="dragon-cycle-strip" id="kvihanCycleStrip"></div>

                <div class="dragon-year-note" id="kvihanYearNote" style="--dragon-accent:#2ECC71; margin-bottom: 22px;"></div>

                <div class="seasons-grid" id="kvihanMonthsGrid"></div>
            `;

            const cycleSelect = container.querySelector("#kvihanCycleYear");
            const leapWrapper = container.querySelector("#kvihanLeapWrapper");
            const leapAfterSelect = container.querySelector("#kvihanLeapAfter");
            const cycleStrip = container.querySelector("#kvihanCycleStrip");
            const noteEl = container.querySelector("#kvihanYearNote");
            const totalDaysEl = container.querySelector("#kvihanTotalDays");
            const gridEl = container.querySelector("#kvihanMonthsGrid");

            function renderCycleStrip(activeYear) {
                cycleStrip.innerHTML = FOUR_YEAR_CYCLE.map((cfg) => {
                    const active = cfg.cycleYear === activeYear ? " active-year" : "";
                    const accent = cfg.isLeap ? SEASON_COLORS.leap : SEASON_COLORS.spring;
                    return `
                        <button type="button"
                            class="dragon-year-chip${active}"
                            data-year="${cfg.cycleYear}"
                            style="--dragon-accent:${accent}; --dragon-bg:${h.hexToRgba(accent, 0.25)};">
                            <strong>${cfg.label}</strong><br>
                            <small style="color:#bbb;">Старт: ${cfg.anchorLabel}</small>
                        </button>
                    `;
                }).join("");

                cycleStrip.querySelectorAll(".dragon-year-chip").forEach((btn) => {
                    btn.onclick = () => {
                        cycleSelect.value = btn.dataset.year;
                        renderKvihan();
                    };
                });
            }

            function renderKvihan() {
                const yearNum = parseInt(cycleSelect.value, 10) || 1;
                const yearCfg = FOUR_YEAR_CYCLE.find((y) => y.cycleYear === yearNum) || FOUR_YEAR_CYCLE[0];
                const isLeap = yearCfg.isLeap;
                leapWrapper.style.display = isLeap ? "flex" : "none";
                const leapAfterMonth = parseInt(leapAfterSelect.value, 10) || yearCfg.leapAfter;

                renderCycleStrip(yearCfg.cycleYear);
                noteEl.innerHTML = `<strong>${yearCfg.label}:</strong> ${yearCfg.note} 1–3 місяці — весна, 4–6 — літо, 7–9 — осінь, 10–12 — зима.`;

                const months = buildMonths(isLeap, leapAfterMonth);
                const { dateToSlot, slotToDates, totalDays } = buildContinuousMapping(yearCfg, months, h);
                totalDaysEl.textContent = String(totalDays);

                gridEl.innerHTML = "";
                months.forEach((month) => {
                    const card = document.createElement("div");
                    card.className = "season-card" + (month.isLeapMonth ? " leap-month-card" : "");
                    card.style.setProperty("--accent", month.color);
                    card.innerHTML = `
                        <div class="season-header">
                            <h3 style="color:${month.color}">${month.heading}</h3>
                            <span class="season-meta">${month.days} дн.</span>
                        </div>
                    `;

                    const daysGrid = document.createElement("div");
                    daysGrid.className = "days-grid";

                    for (let d = 1; d <= month.days; d++) {
                        const key = `${month.keyPrefix}-${d}`;
                        const cell = document.createElement("div");
                        cell.className = "day-cell";
                        cell.textContent = d;

                        const ddmmList = slotToDates.get(key) || [];
                        const entries = collectSlotEvents("kvihan", key, ddmmList, h);

                        if (entries.length > 0) {
                            cell.classList.add("has-event");
                            cell.style.setProperty("--accent", month.color);
                            cell.style.setProperty("--event-bg", h.hexToRgba(month.color, 0.25));
                            cell.title = entries.map((e) => (e.ddmm ? `${e.ev.title} (${e.ddmm})` : e.ev.title)).join(" • ");
                            cell.onclick = () => openCombinedModal(
                                h,
                                `${yearCfg.label} • ${month.title}, день ${d}`,
                                month.color,
                                entries
                            );
                        }

                        daysGrid.appendChild(cell);
                    }

                    card.appendChild(daysGrid);
                    gridEl.appendChild(card);
                });

                h.renderRealCalendar({
                    title: `Приклад відповідності реальному календарю (${yearCfg.label})`,
                    desc: `Безперервний відлік від старту ${yearCfg.anchorLabel}. Усі опорні дати з GLOBAL_EVENTS залишаються доступними й можуть сходитися в одному слоті.`,
                    getDayInfo(cur, ddmm) {
                        const slot = dateToSlot.get(ddmm);
                        if (!slot) return null;
                        const globalEv = window.GLOBAL_EVENTS && window.GLOBAL_EVENTS[ddmm];
                        return {
                            color: slot.month.color,
                            tooltip: globalEv
                                ? `${ddmm} • ${globalEv.title} → ${slot.month.title}, день ${slot.day}`
                                : `${ddmm} → ${slot.month.title}, день ${slot.day}`
                        };
                    }
                });
            }

            cycleSelect.addEventListener("change", renderKvihan);
            leapAfterSelect.addEventListener("change", renderKvihan);

            renderKvihan();
        }
    };
})();