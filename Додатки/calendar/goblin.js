(function () {
    function getGoblinPhaseMeta(day) {
        if (day <= 2 || day >= 28) {
            return { name: "Темні ночі", color: "#7C5CFF", faint: day === 30 };
        }
        if (day <= 7) {
            return { name: "Молодий серп", color: "#98E8C1", faint: false };
        }
        if (day <= 13) {
            return { name: "Зростаючий Місяць", color: "#7BADE2", faint: false };
        }
        if (day <= 16) {
            return { name: "Повня", color: "#FFD166", faint: false };
        }
        if (day <= 22) {
            return { name: "Спадаючий Місяць", color: "#F2994A", faint: false };
        }
        return { name: "Старий серп", color: "#B59F84", faint: false };
    }

    window.CALENDAR_ORDER.push("goblin");
    window.CALENDAR_MODULES.goblin = {
        id: "goblin",
        label: "Гобліноїдський відлік часу",
        title: "Гобліноїдський відлік часу",
        subtitle: "Кочовий облік за місячними обертами, фазами та природними періодами Банхаяду",

        render(container, h) {
            container.innerHTML = `
                <div class="dragon-year-note" style="--dragon-accent:#78C257;">
                    Гобліноїди не мають єдиного офіційного календаря: як кочові племена, вони звіряють час із природними циклами, фазами Місяця та зміною стоянок, а провідниками цього обліку виступають шамани й знахарі.
                    <div class="goblin-lore-details">
                        <div>
                            <strong>Як зберігається пам'ять:</strong>
                            <ul>
                                <li><em>Посох обертів</em> — зарубки циклів і ключових віх.</li>
                                <li><em>Камені стоянок</em> — знаки води, небезпек і прихистку.</li>
                                <li><em>Пісні шляхів</em> — усні маршрути та орієнтири.</li>
                                <li><em>Досвід шамана</em> — минулі паводки, посухи й переходи.</li>
                            </ul>
                        </div>
                        <div>
                            <strong>Приклад біля притоки:</strong> вода каламутніє й пришвидшується після дощів вище; згодом рівень падає, трава жовтіє — шаман веде клан до великої річки, поки малі джерела не зникли.
                        </div>
                    </div>
                </div>

                <div class="cal-controls">
                    <label>
                        Вік у місячних обертах:
                        <input type="number" id="goblinTurnsInput" min="1" max="1200" value="15" style="width: 90px;">
                    </label>
                    <div class="cal-stats">
                        Сонячний еквівалент: <strong id="goblinAgeOutput">~1 рік 3 міс.</strong>
                    </div>
                    <div class="cal-stats">
                        1 оберт: <strong>~29,5 дня</strong>
                    </div>
                </div>

                <div class="goblin-phases-strip" aria-label="Фази місячного оберту">
                    <span class="goblin-phase-pill" style="--p-color:#7C5CFF;"><span class="goblin-phase-dot"></span>1–2, 28–30: Темні ночі</span>
                    <span class="goblin-phase-pill" style="--p-color:#98E8C1;"><span class="goblin-phase-dot"></span>3–7: Молодий серп</span>
                    <span class="goblin-phase-pill" style="--p-color:#7BADE2;"><span class="goblin-phase-dot"></span>8–13: Зростаючий</span>
                    <span class="goblin-phase-pill" style="--p-color:#FFD166;"><span class="goblin-phase-dot"></span>14–16: Повня</span>
                    <span class="goblin-phase-pill" style="--p-color:#F2994A;"><span class="goblin-phase-dot"></span>17–22: Спадаючий</span>
                    <span class="goblin-phase-pill" style="--p-color:#B59F84;"><span class="goblin-phase-dot"></span>23–27: Старий серп</span>
                </div>

                <div class="goblin-turn-card">
                    <div class="season-header">
                        <h3 style="color:#26CEAA;">Оберт</h3>
                        <span class="season-meta">~29,5 дн.</span>
                    </div>
                    <div class="days-grid" id="goblinSingleTurnGrid"></div>
                </div>

                <h3>Природні періоди Банхаяду</h3>
                <div class="goblin-timeline-bar">
                    <div class="goblin-timeline-seg" style="--seg-color:#6BCB77;">1. Пробудження</div>
                    <div class="goblin-timeline-seg" style="--seg-color:#26CEAA;">2. Розквіт</div>
                    <div class="goblin-timeline-seg" style="--seg-color:#E5B84B;">3. Висихання</div>
                    <div class="goblin-timeline-seg" style="--seg-color:#7BADE2;">4. Повернення вод</div>
                    <div class="goblin-timeline-seg" style="--seg-color:#9D7BFF;">5. Завмирання</div>
                </div>

                <div class="goblin-periods-grid">
                    <div class="goblin-period-card" style="--p-color:#6BCB77;">
                        <div class="goblin-period-head">
                            <h4>1. Пробудження</h4>
                            <span class="goblin-period-tag">Вихід зі стоянок</span>
                        </div>
                        <p><strong>Ознаки:</strong> танення снігу в північних землях, поява першої зелені, наповнення струмків, повернення перелітних птахів.</p>
                        <p><strong>Що робить клан:</strong> залишає зимові стоянки, вирушає до лісових галявин і молодих пасовищ. Шаман стежить за рівнем річок, адже весняні води можуть зробити переправи небезпечними.</p>
                    </div>

                    <div class="goblin-period-card" style="--p-color:#26CEAA;">
                        <div class="goblin-period-head">
                            <h4>2. Розквіт</h4>
                            <span class="goblin-period-tag">Великі переходи</span>
                        </div>
                        <p><strong>Ознаки:</strong> густа рослинність, повноводні річки, цвітіння луків, активність тварин.</p>
                        <p><strong>Що робить клан:</strong> користується багатими пасовищами, полює, збирає плоди та поповнює запаси. Це найсприятливіший час для великих переходів і зустрічей між кланами.</p>
                    </div>

                    <div class="goblin-period-card" style="--p-color:#E5B84B;">
                        <div class="goblin-period-head">
                            <h4>3. Висихання</h4>
                            <span class="goblin-period-tag">До великих вод</span>
                        </div>
                        <p><strong>Ознаки:</strong> пожовтіння трави, пересихання малих струмків, зниження рівня річок, спека та пилові вітри.</p>
                        <p><strong>Що робить клан:</strong> залишає відкриті рівнини, рухається до великих річок, джерел і затінених долин. Шаман визначає, які водойми витримають посушливий період.</p>
                    </div>

                    <div class="goblin-period-card" style="--p-color:#7BADE2;">
                        <div class="goblin-period-head">
                            <h4>4. Повернення вод</h4>
                            <span class="goblin-period-tag">Перевірка шляхів</span>
                        </div>
                        <p><strong>Ознаки:</strong> прохолодніші дні, зміна вітрів, перші тривалі дощі, відновлення струмків, пожвавлення рослинності.</p>
                        <p><strong>Що робить клан:</strong> залишає виснажені літні стоянки, шукає захищені місця та готується до холодів. Шаман оцінює, чи достатньо води повернулося, щоб знову користуватися старими маршрутами.</p>
                    </div>

                    <div class="goblin-period-card wide-last" style="--p-color:#9D7BFF;">
                        <div class="goblin-period-head">
                            <h4>5. Завмирання</h4>
                            <span class="goblin-period-tag">Зимівля</span>
                        </div>
                        <p><strong>Ознаки:</strong> холодні ночі, відмирання трави, листопад, замерзання дрібних водойм, зниження активності тварин.</p>
                        <p><strong>Що робить клан:</strong> переходить до зимових стоянок у захищених долинах, лісах або поблизу водойм, які не замерзають. Зберігає запаси й чекає нового пробудження.</p>
                    </div>
                </div>

                <h3>Життя кланів у різних частинах Банхаяду</h3>
                <div class="goblin-regions-grid">
                    <div class="goblin-region-card" style="--r-color:#4DA6FF;">
                        <h4>Північний Банхаяд</h4>
                        <p>Більше лісових стоянок, річок і природних укриттів. Головна небезпека — весняні розливи та холодні зими.</p>
                    </div>
                    <div class="goblin-region-card" style="--r-color:#98E8C1;">
                        <h4>Центральний Банхаяд</h4>
                        <p>Переміщення між лісами, луками й відкритими пасовищами. Важливо вчасно змінювати стоянки.</p>
                    </div>
                    <div class="goblin-region-card" style="--r-color:#E5B84B;">
                        <h4>Південний Банхаяд</h4>
                        <p>Залежність від великих річок і постійних джерел. Найважливіше — передбачити посуху та не втратити доступ до води.</p>
                    </div>
                </div>
            `;

            const turnsInput = container.querySelector("#goblinTurnsInput");
            const ageOutput = container.querySelector("#goblinAgeOutput");
            const gridEl = container.querySelector("#goblinSingleTurnGrid");

            function updateGoblinAge() {
                const turns = Math.max(1, parseInt(turnsInput.value, 10) || 1);
                const totalDays = turns * 29.5;
                const years = Math.floor(totalDays / 365.25);
                const remDays = totalDays - years * 365.25;
                const months = Math.floor(remDays / 30.4375);

                const parts = [];
                if (years > 0) parts.push(`${years} р.`);
                if (months > 0) parts.push(`${months} міс.`);
                if (parts.length === 0) parts.push(`${Math.round(totalDays)} дн.`);
                ageOutput.textContent = `~${parts.join(" ")} (${totalDays.toFixed(0)} дн.)`;
            }

            gridEl.innerHTML = "";
            for (let d = 1; d <= 30; d++) {
                const phase = getGoblinPhaseMeta(d);
                const cell = document.createElement("div");
                cell.className = "day-cell goblin-day-cell" + (phase.faint ? " faint" : "");
                cell.textContent = d;
                cell.style.setProperty("--n-color", phase.color);
                cell.style.setProperty("--n-bg", h.hexToRgba(phase.color, 0.42));
                cell.title = phase.faint
                    ? `Ніч ${d} • ${phase.name} (умовна у 29-денних обертах)`
                    : `Ніч ${d} • ${phase.name}`;
                gridEl.appendChild(cell);
            }

            turnsInput.addEventListener("input", updateGoblinAge);
            updateGoblinAge();
        }
    };
})();