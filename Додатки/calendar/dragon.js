(function () {
    const DRAGON_SEASON_PALETTE = {
        spring: "#2ECC71",
        summer: "#F4C430",
        autumn: "#E05A47",
        winter: "#4E79FF",
        leap: "#C084FC"
    };

    const DRAGON_MONTHS_META = {
        1: { cn: "春月", ua: "Чунь-юе", meaning: "Весняний місяць", season: "spring" },
        2: { cn: "暖月", ua: "Нуань-юе", meaning: "Теплий місяць", season: "spring" },
        3: { cn: "花月", ua: "Хуа-юе", meaning: "Місяць квітів", season: "spring" },
        4: { cn: "夏月", ua: "Ся-юе", meaning: "Літній місяць", season: "summer" },
        5: { cn: "炎月", ua: "Янь-юе", meaning: "Місяць спеки", season: "summer" },
        6: { cn: "雨月", ua: "Юй-юе", meaning: "Місяць дощів", season: "summer" },
        7: { cn: "秋月", ua: "Цюй-юе", meaning: "Осінній місяць", season: "autumn" },
        8: { cn: "凉月", ua: "Лян-юе", meaning: "Місяць прохолоди", season: "autumn" },
        9: { cn: "霜月", ua: "Шуан-юе", meaning: "Місяць інею", season: "autumn" },
        10: { cn: "冬月", ua: "Дун-юе", meaning: "Зимовий місяць", season: "winter" },
        11: { cn: "寒月", ua: "Хань-юе", meaning: "Місяць холодів", season: "winter" },
        12: { cn: "雪月", ua: "Сюе-юе", meaning: "Місяць снігу", season: "winter" }
    };

    const DRAGON_PATRONS = [
        { id: 1, name: "Ю Лон Ван", colorLabel: "Смарагдовий", color: "#2ECC71", clan: "Дорогоцінний", breath: "Психічна", yang: "Рік знань, мудрості та відкриттів. Час навчання, пошуку істини й поширення знань.", yin: "Рік таємниць, роздумів і переосмислення. Час збереження знань, досліджень і пошуку прихованого." },
        { id: 2, name: "Бі Лон Гунчжу", colorLabel: "Сапфіровий", color: "#4DA6FF", clan: "Дорогоцінний", breath: "Грім", yang: "Рік стратегії, рішучості та випробувань. Час діяти, вести за собою й здобувати перемоги.", yin: "Рік хитрості, планування та дипломатії. Час обмірковувати кроки, укладати союзи й уникати відкритого зіткнення." },
        { id: 3, name: "Джин Лон Цзянцзюн", colorLabel: "Топазовий", color: "#F5C542", clan: "Дорогоцінний", breath: "Некротична", yang: "Рік змін, завершень і відновлення. Час відпускати старе та приймати неминуче.", yin: "Рік пам'яті, скорботи й спокою. Час вшанування померлих, осмислення втрат і примирення з минулим." },
        { id: 4, name: "Ци Лон Сяньцзи", colorLabel: "Аметистовий", color: "#A66CFF", clan: "Дорогоцінний", breath: "Силова", yang: "Рік відкриттів, натхнення та проривів. Час мріяти, досліджувати незвідане й виходити за межі звичного.", yin: "Рік передбачень, сновидінь і таємних знань. Час дослухатися до знаків і шукати приховані зв'язки." },
        { id: 5, name: "Шуй Лон Шень", colorLabel: "Кришталевий", color: "#7CE8FF", clan: "Дорогоцінний", breath: "Променева", yang: "Рік магії, подорожей і взаєморозуміння. Час відкривати нові шляхи, укладати угоди й обмінюватися знаннями.", yin: "Рік споглядання, зірок і внутрішнього пошуку. Час спостерігати, досліджувати таємниці світу й знаходити рівновагу." },
        { id: 6, name: "Бей Лон Шеньчже", colorLabel: "Золотий", color: "#FFD166", clan: "Металевий", breath: "Вогонь", yang: "Рік справедливості, мужності та перемоги. Час боротися зі злом, захищати слабких і відстоювати правду.", yin: "Рік випробувань, очищення та спокути. Час визнавати помилки, долати власні слабкості й відновлювати справедливість." },
        { id: 7, name: "Ін Лон Нюшен", colorLabel: "Срібний", color: "#C8D3DC", clan: "Металевий", breath: "Холод", yang: "Рік життя, мистецтва та мандрів. Час творити, подорожувати, знайомитися й допомагати іншим.", yin: "Рік милосердя, зцілення та спокою. Час піклуватися про близьких, відновлювати сили й шукати гармонію." },
        { id: 8, name: "Хон Лон Чжанши", colorLabel: "Бронзовий", color: "#D48C46", clan: "Металевий", breath: "Блискавка", yang: "Рік боротьби за свободу та справедливість. Час протистояти тиранії й захищати власні переконання.", yin: "Рік миру, перемовин і примирення. Час шукати компроміси, припиняти конфлікти й відновлювати зруйноване." },
        { id: 9, name: "Тун Лон Гонзґанґ", colorLabel: "Мідний", color: "#E07A5F", clan: "Металевий", breath: "Кислота", yang: "Рік винахідливості, дотепності та відкриттів. Час розв'язувати складні завдання й випробовувати нові ідеї.", yin: "Рік загадок, хитрощів і сумнівів. Час ставити запитання, шукати нестандартні рішення й не довіряти очевидному." },
        { id: 10, name: "Ті Лон Сюечже", colorLabel: "Латунний", color: "#E5B84B", clan: "Металевий", breath: "Вогонь", yang: "Рік історій, слави та великих звершень. Час творити легенди й залишати слід у пам'яті нащадків.", yin: "Рік пам'яті, переказів і спадщини. Час зберігати традиції, вивчати минуле й передавати досвід." },
        { id: 11, name: "Хуо Лон Нюван", colorLabel: "Червоний", color: "#FF595E", clan: "Хроматичний", breath: "Вогонь", yang: "Рік пристрасті, амбіцій і влади. Час сміливих прагнень, великих бажань і запеклої боротьби за своє.", yin: "Рік спокус, заздрості та прихованих бажань. Час випробування гордині, жадібності й самоконтролю." },
        { id: 12, name: "Лан Лон Ціцзе", colorLabel: "Синій", color: "#3A86FF", clan: "Хроматичний", breath: "Блискавка", yang: "Рік сили, рішучості та стихійних змін. Час швидких дій, ризику й масштабних протистоянь.", yin: "Рік підступності, терпіння та прихованої боротьби. Час вичікувати, плести плани й використовувати слабкості супротивників." },
        { id: 13, name: "Ду Лон Нюв", colorLabel: "Зелений", color: "#38B000", clan: "Хроматичний", breath: "Отрута", yang: "Рік змін, спокус і руйнування старого. Час випробувань, коли приховане виходить назовні.", yin: "Рік отрути, брехні та розкладу. Час підозр, інтриг і повільного занепаду." },
        { id: 14, name: "Бей Лон Моу", colorLabel: "Білий", color: "#F1F5F9", clan: "Хроматичний", breath: "Холод", yang: "Рік розуму, витривалості та суворих випробувань. Час холодного розрахунку, дисципліни й виживання.", yin: "Рік жорстокості, ізоляції та безжальної пам'яті. Час зіткнутися з наслідками вчинків і не забувати завданого зла." },
        { id: 15, name: "Хей Лон Емоу", colorLabel: "Чорний", color: "#7A869A", clan: "Хроматичний", breath: "Кислота", yang: "Рік руйнування, кінця та великих потрясінь. Час ламати застаріле й зустрічати неминучі зміни.", yin: "Рік занепаду, розпаду та забуття. Час втрат, виснаження й остаточного завершення старого порядку." }
    ];

    const METONIC_LEAP_YEARS = new Set([3, 6, 8, 11, 14, 17, 19]);
    const INTERCALARY_MONTH_CYCLE = [2, 4, 6, 8, 10, 11, 4];

    let activeDragonYear = 1;

    function collectSlotEvents(calendarId, key, ddmmList, h) {
        const globalEvents = window.GLOBAL_EVENTS || {};
        const localMap = (window.BY_CALENDAR && window.BY_CALENDAR[calendarId]) || {};
        const entries = [];

        if (localMap[key]) {
            entries.push({ source: "local", ddmm: ddmmList[0] || "", ev: localMap[key] });
        }

        const seenTitles = new Set(entries.map((e) => `${e.ddmm}|${e.ev.title}`));
        for (const ddmm of ddmmList) {
            const ev = globalEvents[ddmm];
            if (!ev) continue;
            const sig = `${ddmm}|${ev.title}`;
            if (seenTitles.has(sig)) continue;
            seenTitles.add(sig);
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

    window.CALENDAR_ORDER.push("dragon");
    window.CALENDAR_MODULES.dragon = {
        id: "dragon",
        label: "Драконітський календар",
        title: "Драконітський календар",
        subtitle: "Місячний календар природних явищ • Початок року з весни • 30-річний цикл покровителів",

        render(container, h) {
            container.innerHTML = `
                <div class="dragon-banner" id="dragonBanner"></div>
                <div class="dragon-year-note" id="dragonYearNote"></div>

                <h3>30-річне коло покровителів</h3>
                <div class="dragon-cycle-strip" id="dragonCycleStrip"></div>

                <h3>Місячний поділ року</h3>
                <div class="seasons-grid" id="dragonLunarGrid"></div>

                <div class="liner" style="margin: 26px 0; color: #ccc; font-size: 0.92em;">
                    <strong>Правило вставного місяця:</strong> високосні роки визначаються автоматично за 19-річним циклом (роки 3, 6, 8, 11, 14, 17, 19); додатковий місяць зберігає номер попереднього зірочкою та повторює його назву з префіксом <strong>Жун (闰)</strong> — наприклад, <code>2*. Жун Нуань-юе (闰暖月)</code>. Спільні дати з загального календаря зсуваються разом із місячним потоком і не зникають у звичайні роки.
                </div>
            `;

            const dragonBanner = container.querySelector("#dragonBanner");
            const dragonYearNote = container.querySelector("#dragonYearNote");
            const dragonCycleStrip = container.querySelector("#dragonCycleStrip");
            const dragonLunarGrid = container.querySelector("#dragonLunarGrid");

            function getDragonLeapInfo(year) {
                const metonicPos = ((year - 1) % 19) + 1;
                const isLeap = METONIC_LEAP_YEARS.has(metonicPos);
                const leapIndex = [...METONIC_LEAP_YEARS].indexOf(metonicPos);
                const intercalaryMonth = isLeap ? INTERCALARY_MONTH_CYCLE[leapIndex % INTERCALARY_MONTH_CYCLE.length] : null;
                return { isLeap, intercalaryMonth };
            }

            function buildDragonMonthsList(year) {
                const { isLeap, intercalaryMonth } = getDragonLeapInfo(year);
                const months = [];
                for (let m = 1; m <= 12; m++) {
                    const meta = DRAGON_MONTHS_META[m];
                    months.push({
                        monthNumber: m,
                        isLeapMonth: false,
                        keyPrefix: `m${m}`,
                        headingLabel: `${m}. ${meta.ua} (${meta.cn})`,
                        title: `${meta.ua} (${meta.cn})`,
                        meaning: meta.meaning,
                        days: m % 2 === 1 ? 30 : 29,
                        color: DRAGON_SEASON_PALETTE[meta.season]
                    });
                    if (isLeap && m === intercalaryMonth) {
                        const leapCn = `闰${meta.cn.slice(0, 1)}月`;
                        const leapUa = `Жун ${meta.ua}`;
                        months.push({
                            monthNumber: m,
                            isLeapMonth: true,
                            keyPrefix: "intercalary-1",
                            headingLabel: `${m}*. ${leapUa} (${leapCn}) <span class="leap-badge">Жун</span>`,
                            title: `${leapUa} (${leapCn})`,
                            meaning: `Додатковий місяць • ${meta.meaning}`,
                            days: 29,
                            color: DRAGON_SEASON_PALETTE.leap
                        });
                    }
                }
                return months;
            }

            function buildDragonYearMapping(year) {
                const months = buildDragonMonthsList(year);
                const totalLunarDays = months.reduce((acc, m) => acc + m.days, 0);
                // Дрейф старту між роками циклу (зсув ~ -11 дн. на рік, компенсація у високосні роки)
                const driftDays = -((year - 1) * 11) % 29;
                const springStartUtc = Date.UTC(2026, 2, 21 + driftDays);
                const solarSpanDays = 365;

                const daySlots = [];
                for (const m of months) {
                    for (let d = 1; d <= m.days; d++) {
                        daySlots.push({ month: m, day: d, key: `${m.keyPrefix}-${d}` });
                    }
                }

                const dateToDragon = new Map();
                const slotToDates = new Map();

                for (let offset = 0; offset < solarSpanDays; offset++) {
                    const cur = new Date(springStartUtc + offset * 86400000);
                    const ddmm = h.formatDdMm(cur);
                    const slotIdx = Math.min(daySlots.length - 1, Math.floor((offset / solarSpanDays) * totalLunarDays));
                    const slot = daySlots[slotIdx];

                    dateToDragon.set(ddmm, slot);
                    const list = slotToDates.get(slot.key) || [];
                    if (!list.includes(ddmm)) list.push(ddmm);
                    slotToDates.set(slot.key, list);
                }

                // Гарантуємо, що кожна опорна дата з GLOBAL_EVENTS залишається доступною як точка збірки
                const globalEvents = window.GLOBAL_EVENTS || {};
                for (const ddmm of Object.keys(globalEvents)) {
                    if (dateToDragon.has(ddmm)) continue;
                    const [dd, mm] = ddmm.split("-").map(Number);
                    const targetUtc = Date.UTC(2026, mm - 1, dd);
                    let bestOffset = 0;
                    let bestDiff = Infinity;
                    for (let offset = 0; offset < solarSpanDays; offset++) {
                        const cur = new Date(springStartUtc + offset * 86400000);
                        const curDdMm = h.formatDdMm(cur);
                        const [cDd, cMm] = curDdMm.split("-").map(Number);
                        const curUtc = Date.UTC(2026, cMm - 1, cDd);
                        const diff = Math.abs(targetUtc - curUtc);
                        if (diff < bestDiff) {
                            bestDiff = diff;
                            bestOffset = offset;
                        }
                    }
                    const slotIdx = Math.min(daySlots.length - 1, Math.floor((bestOffset / solarSpanDays) * totalLunarDays));
                    const slot = daySlots[slotIdx];
                    dateToDragon.set(ddmm, slot);
                    const list = slotToDates.get(slot.key) || [];
                    if (!list.includes(ddmm)) list.push(ddmm);
                    slotToDates.set(slot.key, list);
                }

                return { months, dateToDragon, slotToDates, springStartUtc };
            }

            function renderYear() {
                const patron = DRAGON_PATRONS[(activeDragonYear - 1) % 15];
                const isYang = activeDragonYear % 2 === 1;
                const polarity = isYang ? "Ян" : "Інь";
                const { isLeap, intercalaryMonth } = getDragonLeapInfo(activeDragonYear);
                const { months, dateToDragon, slotToDates, springStartUtc } = buildDragonYearMapping(activeDragonYear);
                const anchorLabel = h.formatDdMm(new Date(springStartUtc));

                dragonBanner.innerHTML = `
                    <div class="dragon-stat-card" style="--dragon-accent:${patron.color}">
                        <small>Покровитель року</small>
                        <strong>${patron.name}</strong>
                        <div style="font-size:0.82em;color:#aaa;margin-top:4px;">${patron.colorLabel} • ${patron.clan} рід</div>
                    </div>
                    <div class="dragon-stat-card" style="--dragon-accent:${patron.color}">
                        <small>Прояв та дихальна зброя</small>
                        <strong>${polarity} • ${patron.breath}</strong>
                        <div style="font-size:0.82em;color:#aaa;margin-top:4px;">Рік ${activeDragonYear} із 30-річного кола</div>
                    </div>
                    <div class="dragon-stat-card" style="--dragon-accent:${patron.color}">
                        <small>Місячний рік</small>
                        <strong>${isLeap ? `13 місяців (додатковий після ${intercalaryMonth})` : "12 місяців"}</strong>
                        <div style="font-size:0.82em;color:#aaa;margin-top:4px;">Опорний старт: ${anchorLabel}</div>
                    </div>
                `;

                dragonYearNote.style.setProperty("--dragon-accent", patron.color);
                dragonYearNote.innerHTML = `<strong>Рік ${polarity}:</strong> ${isYang ? patron.yang : patron.yin}`;

                dragonCycleStrip.innerHTML = "";
                for (let y = 1; y <= 30; y++) {
                    const p = DRAGON_PATRONS[(y - 1) % 15];
                    const pol = y % 2 === 1 ? "Ян" : "Інь";
                    const info = getDragonLeapInfo(y);
                    const chip = document.createElement("button");
                    chip.type = "button";
                    chip.className = "dragon-year-chip" + (y === activeDragonYear ? " active-year" : "");
                    chip.style.setProperty("--dragon-accent", p.color);
                    chip.style.setProperty("--dragon-bg", h.hexToRgba(p.color, 0.25));
                    chip.innerHTML = `<strong>${y}. ${p.name}</strong><br><span style="color:#aaa">${pol} • ${info.isLeap ? "13 міс." : "12 міс."}</span>`;
                    chip.onclick = () => {
                        activeDragonYear = y;
                        renderYear();
                    };
                    dragonCycleStrip.appendChild(chip);
                }

                dragonLunarGrid.innerHTML = "";
                months.forEach((month) => {
                    const card = document.createElement("div");
                    card.className = "season-card" + (month.isLeapMonth ? " leap-month-card" : "");
                    card.style.setProperty("--accent", month.color);
                    card.innerHTML = `
                        <div class="season-header">
                            <h3 style="color:${month.color}">${month.headingLabel}</h3>
                            <span class="season-meta">${month.days} дн.</span>
                        </div>
                        <div class="season-sub">${month.meaning}</div>
                    `;

                    const grid = document.createElement("div");
                    grid.className = "days-grid";
                    for (let d = 1; d <= month.days; d++) {
                        const key = `${month.keyPrefix}-${d}`;
                        const cell = document.createElement("div");
                        cell.className = "day-cell";
                        cell.textContent = d;

                        const ddmmList = slotToDates.get(key) || [];
                        const entries = collectSlotEvents("dragon", key, ddmmList, h);

                        if (entries.length > 0) {
                            cell.classList.add("has-event");
                            cell.style.setProperty("--accent", month.color);
                            cell.style.setProperty("--event-bg", h.hexToRgba(month.color, 0.25));
                            cell.title = entries.map((e) => (e.ddmm ? `${e.ev.title} (${e.ddmm})` : e.ev.title)).join(" • ");
                            cell.onclick = () => openCombinedModal(
                                h,
                                `Рік ${activeDragonYear} (${patron.name}, ${polarity}) • ${month.title}, день ${d}`,
                                month.color,
                                entries
                            );
                        }
                        grid.appendChild(cell);
                    }
                    card.appendChild(grid);
                    dragonLunarGrid.appendChild(card);
                });

                h.renderRealCalendar({
                    title: "Приклад відповідності реальному календарю (Драконітський)",
                    desc: `Опорний старт ${anchorLabel}. Спільні події зберігаються в усіх роках і можуть сходитися в одному слоті у високосні періоди.`,
                    getDayInfo(cur, ddmm) {
                        const slot = dateToDragon.get(ddmm);
                        if (!slot) return null;
                        const globalEv = window.GLOBAL_EVENTS && window.GLOBAL_EVENTS[ddmm];
                        return {
                            color: slot.month.color,
                            tooltip: globalEv
                                ? `${ddmm} [спільна: ${globalEv.title}] → ${slot.month.title}, день ${slot.day}`
                                : `${ddmm} → ${slot.month.title}, день ${slot.day}`
                        };
                    }
                });
            }

            renderYear();
        }
    };
})();