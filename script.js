// ========= Smooth scrolling =========
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            const href = this.getAttribute("href");
            if (!href || href === "#") return;
            const target = document.querySelector(href);
            if (!target) return;
            e.preventDefault();
            target.scrollIntoView({ behavior: "smooth", block: "start" });
        });
    });
});

const fullDayNames = {
    mon: "Monday",
    tue: "Tuesday",
    wed: "Wednesday",
    thu: "Thursday",
    fri: "Friday"
};

// ========= SUBJECT + TIMETABLE DATA =========
const subjects = {
  classTeacher: {
    name: "Class Teacher’s Period",
    emoji: "👩‍🏫",
    colorClass: "icon-purple",
    link: "https://meet.google.com/rww-dpnx-zdk",
    teacher: "MS SUVIDHA CHOUBEY",
    subtitle: "Daily welcome & recap",
    time: "8:15 – 8:45 AM",
    start: "08:15",
    end: "08:45"
  },
  english: {
    name: "English",
    emoji: "📘",
    colorClass: "icon-blue",
    link: "https://meet.google.com/rww-dpnx-zdk",
    teacher: "MS SUVIDHA CHOUBEY",
    subtitle: "Reading & grammar practice"
  },
  hindi: {
    name: "Hindi",
    emoji: "📝",
    colorClass: "icon-orange",
    link: "https://meet.google.com/vyo-bsju-nrp",
    teacher: "MS ARCHANA",
    subtitle: "Writing & stories"
  },
  math: {
    name: "Math",
    emoji: "🔢",
    colorClass: "icon-green",
    link: "https://meet.google.com/rrh-ezoe-ere",
    teacher: "MS BABLI SINGH",
    subtitle: "Numbers & word problems"
  },
  evs: {
    name: "EVS",
    emoji: "🌍",
    colorClass: "icon-teal",
    link: "https://meet.google.com/wnc-ycrt-vua",
    teacher: "MS KARISHMA BANSAL",
    subtitle: "Our world & nature"
  },
  computer: {
    name: "Computer",
    emoji: "💻",
    colorClass: "icon-cyan",
    link: "https://meet.google.com/esn-kkzo-vva",
    teacher: "MS NISHU",
    subtitle: "Basics & fun activities"
  },
  pe: {
    name: "PE",
    emoji: "🏃‍♂️",
    colorClass: "icon-red",
    link: "https://meet.google.com/ker-gaeg-xju",
    teacher: "MR VINEET",
    subtitle: "Exercise & games"
  },
  library: {
    name: "Library",
    emoji: "📚",
    colorClass: "icon-brown",
    link: "https://meet.google.com/hqa-ixwu-ake",
    teacher: "MS PRANGYA",
    subtitle: "Story time"
  },
  music: {
    name: "Music",
    emoji: "🎵",
    colorClass: "icon-pink",
    link: "https://meet.google.com/thu-aprx-xyz",
    teacher: "MS SHAUEB",
    subtitle: "Singing & rhythm"
  },
  dance: {
    name: "Dance",
    emoji: "💃",
    colorClass: "icon-yellow",
    link: "https://meet.google.com/asq-bpzg-dqb",
    teacher: "MS AYUSHI",
    subtitle: "Steps & moves"
  },
  art: {
    name: "Art",
    emoji: "🎨",
    colorClass: "icon-brown",
    link: "https://meet.google.com/asq-bpzg-dqb",
    teacher: "MS PRIYA PAWAR",
    subtitle: "Drawing & coloring"
  }
};

// timings for periods and breaks
const periodTimes = {
  p1:  { label: "1st Period",  time: "8:50 – 9:30 AM",  start: "08:50", end: "09:30" },
  fruit: { label: "Fruit Break", time: "9:30 – 9:40 AM", start: "09:30", end: "09:40" },
  p2:  { label: "2nd Period",  time: "9:40 – 10:15 AM", start: "09:40", end: "10:15" },
  p3:  { label: "3rd Period",  time: "10:20 – 10:55 AM", start: "10:20", end: "10:55" },
  p4:  { label: "4th Period",  time: "11:00 – 11:40 AM", start: "11:00", end: "11:40" },
  lunch: { label: "Lunch Break", time: "11:40 – 12:00 PM", start: "11:40", end: "12:00" },
  p5:  { label: "5th Period",  time: "12:00 – 12:30 PM", start: "12:00", end: "12:30" },
  p6:  { label: "6th Period",  time: "12:35 – 1:10 PM",  start: "12:35", end: "13:10" }
};

// Day → ordered list (classTeacher, p1, fruit, p2, p3, p4, lunch, p5, p6)
const timetable = {
  mon: [
    { type: "classTeacher" },
    { type: "period", slot: "p1",  subject: "english" },
    { type: "break",  slot: "fruit" },
    { type: "period", slot: "p2",  subject: "english" },
    { type: "period", slot: "p3",  subject: "evs" },
    { type: "period", slot: "p4",  subject: "hindi" },
    { type: "break",  slot: "lunch" },
    { type: "period", slot: "p5",  subject: "art" },
    { type: "period", slot: "p6",  subject: "library" }
  ],
  tue: [
    { type: "classTeacher" },
    { type: "period", slot: "p1",  subject: "hindi" },
    { type: "break",  slot: "fruit" },
    { type: "period", slot: "p2",  subject: "computer" },
    { type: "period", slot: "p3",  subject: "evs" },
    { type: "period", slot: "p4",  subject: "english" },
    { type: "break",  slot: "lunch" },
    { type: "period", slot: "p5",  subject: "music" },
    { type: "period", slot: "p6",  subject: "math" }
  ],
  wed: [
    { type: "classTeacher" },
    { type: "period", slot: "p1",  subject: "english" },
    { type: "break",  slot: "fruit" },
    { type: "period", slot: "p2",  subject: "dance" },
    { type: "period", slot: "p3",  subject: "hindi" },
    { type: "period", slot: "p4",  subject: "english" },
    { type: "break",  slot: "lunch" },
    { type: "period", slot: "p5",  subject: "evs" },
    { type: "period", slot: "p6",  subject: "evs" }
  ],
  thu: [
    { type: "classTeacher" },
    { type: "period", slot: "p1",  subject: "math" },
    { type: "break",  slot: "fruit" },
    { type: "period", slot: "p2",  subject: "hindi" },
    { type: "period", slot: "p3",  subject: "pe" },
    { type: "period", slot: "p4",  subject: "pe" },
    { type: "break",  slot: "lunch" },
    { type: "period", slot: "p5",  subject: "evs" },
    { type: "period", slot: "p6",  subject: "english" }
  ],
  fri: [
    { type: "classTeacher" },
    { type: "period", slot: "p1",  subject: "math" },
    { type: "break",  slot: "fruit" },
    { type: "period", slot: "p2",  subject: "evs" },
    { type: "period", slot: "p3",  subject: "english" },
    { type: "period", slot: "p4",  subject: "hindi" },
    { type: "break",  slot: "lunch" },
    { type: "period", slot: "p5",  subject: "hindi" },
    { type: "period", slot: "p6",  subject: "art" }
  ]
};

const dayLabels = { mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri" };

// ========= Helpers =========
function parseTimeToMinutes(hhmm) {
    const [h, m] = hhmm.split(":").map(Number);
    return h * 60 + m;
}

// Overridden by testDays.js in test mode (otherwise real time)
function getNowMinutes() {
    const now = new Date();
    return now.getHours() * 60 + now.getMinutes();
}

function getCurrentDayKey() {
    const d = new Date().getDay(); // 0 = Sun, 1 = Mon ...
    switch (d) {
        case 1: return "mon";
        case 2: return "tue";
        case 3: return "wed";
        case 4: return "thu";
        case 5: return "fri";
        default: return "mon";
    }
}

// ========= BUILD UI =========
function buildTimetable() {
    const tabsContainer = document.getElementById("day-tabs");
    const groupsWrapper = document.getElementById("day-groups-wrapper");
    if (!tabsContainer || !groupsWrapper) return;

    tabsContainer.innerHTML = "";
    groupsWrapper.innerHTML = "";

    const currentDayKey = getCurrentDayKey();

    const todayLabel = document.getElementById("today-label");
    if (todayLabel) {
        todayLabel.textContent = "Today is " + (dayLabels[currentDayKey] || "");
    }

    // Tabs
    Object.keys(timetable).forEach((dayKey) => {
        const btn = document.createElement("button");
        btn.className = "day-tab" + (dayKey === currentDayKey ? " active" : "");
        btn.dataset.day = dayKey;
        btn.textContent = dayLabels[dayKey];
        tabsContainer.appendChild(btn);
    });

    // Groups
    Object.entries(timetable).forEach(([dayKey, slots]) => {
        const group = document.createElement("div");
        group.className = "day-group";
        group.dataset.day = dayKey;
        if (dayKey !== currentDayKey) group.style.display = "none";

        slots.forEach((slot) => {
            if (slot.type === "classTeacher") {
                const info = subjects.classTeacher;
                const link = document.createElement("a");
                link.className = "category-card-link";
                link.href = info.link;
                link.target = "_blank";
                link.title = `${info.name} by ${info.teacher}`;

                const card = document.createElement("div");
                card.className = "category-card text-center card-class-teacher";
                card.dataset.slot = "classTeacher";

                const icon = document.createElement("div");
                icon.className = `icon-circle ${info.colorClass}`;
                icon.textContent = info.emoji;

                const h5 = document.createElement("h5");
                h5.textContent = info.name;

                const span = document.createElement("span");
                span.textContent = info.subtitle;

                const time = document.createElement("span");
                time.className = "card-time";
                time.textContent = info.time;

                card.appendChild(icon);
                card.appendChild(h5);
                card.appendChild(span);
                card.appendChild(time);
                link.appendChild(card);
                group.appendChild(link);
            } else if (slot.type === "period") {
                const pInfo = periodTimes[slot.slot];
                const sInfo = subjects[slot.subject];
                if (!pInfo || !sInfo) return;

                const link = document.createElement("a");
                link.className = "category-card-link";
                link.href = sInfo.link;
                link.target = "_blank";
                link.title = `${sInfo.name} by ${sInfo.teacher}`;

                const card = document.createElement("div");
                card.className = "category-card text-center period-card period-" + slot.slot;
                card.dataset.slot = slot.slot;

                const icon = document.createElement("div");
                icon.className = `icon-circle ${sInfo.colorClass}`;
                icon.textContent = sInfo.emoji;

                const h5 = document.createElement("h5");
                h5.textContent = `${pInfo.label}: ${sInfo.name}`;

                const span = document.createElement("span");
                span.textContent = sInfo.subtitle;

                const time = document.createElement("span");
                time.className = "card-time";
                time.textContent = pInfo.time;

                card.appendChild(icon);
                card.appendChild(h5);
                card.appendChild(span);
                card.appendChild(time);
                link.appendChild(card);
                group.appendChild(link);
            } else if (slot.type === "break") {
                const bInfo = periodTimes[slot.slot];
                if (!bInfo) return;

                const card = document.createElement("div");
                card.className =
                    "break-card text-center " +
                    (slot.slot === "fruit" ? "card-fruit-break" : "card-lunch-break") +
                    " break-" + slot.slot;
                card.dataset.slot = slot.slot;

                const h5 = document.createElement("h5");
                h5.textContent = bInfo.label;

                const time = document.createElement("span");
                time.className = "card-time";
                time.textContent = bInfo.time;

                card.appendChild(h5);
                card.appendChild(time);
                group.appendChild(card);
            }
        });

        groupsWrapper.appendChild(group);
    });

    // Tab switching
    const dayTabs = document.querySelectorAll(".day-tab");
    const dayGroups = document.querySelectorAll(".day-group");

    dayTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            const targetDay = tab.dataset.day;
            dayTabs.forEach((t) => t.classList.remove("active"));
            tab.classList.add("active");
            dayGroups.forEach((group) => {
                group.style.display = group.dataset.day === targetDay ? "grid" : "none";
            });

            const todayLabel2 = document.getElementById("today-label");
            if (todayLabel2) {
                todayLabel2.textContent = "Today is " + (dayLabels[targetDay] || "");
            }

            updateActiveCard();
        });
    });

    // initial highlight
    updateActiveCard();
}

// ========= Highlight current slot =========
function updateActiveCard() {
    document.querySelectorAll(".card-active").forEach(el =>
        el.classList.remove("card-active")
    );

    const allSlots = {
        classTeacher: { start: subjects.classTeacher.start, end: subjects.classTeacher.end },
        p1: periodTimes.p1,
        fruit: periodTimes.fruit,
        p2: periodTimes.p2,
        p3: periodTimes.p3,
        p4: periodTimes.p4,
        lunch: periodTimes.lunch,
        p5: periodTimes.p5,
        p6: periodTimes.p6
    };

    const nowMinutes = getNowMinutes();
    let currentSlotKey = null;

    Object.entries(allSlots).forEach(([key, val]) => {
        const s = parseTimeToMinutes(val.start);
        const e = parseTimeToMinutes(val.end);
        if (nowMinutes >= s && nowMinutes < e) {
            currentSlotKey = key;
        }
    });

    if (!currentSlotKey) return;

    const visibleGroup = Array.from(document.querySelectorAll(".day-group"))
        .find(g => g.style.display !== "none");
    if (!visibleGroup) return;

    visibleGroup.querySelectorAll(`[data-slot="${currentSlotKey}"]`)
        .forEach(card => card.classList.add("card-active"));
}

// ========= Timetable modal =========
function buildTableForDay(dayKey) {
    const body = document.getElementById("timetable-body");
    const dayLabelEl = document.getElementById("modal-day-label");
    if (!body || !dayLabelEl) return;

    body.innerHTML = "";

    const slots = timetable[dayKey];
    if (!slots) return;

    const today = new Date();
	const dayNameFull = fullDayNames[dayKey] || dayLabels[dayKey] || "";
	const dateStr = today.toLocaleDateString(undefined, {
		year: "numeric",
		month: "short",
		day: "numeric"
	});
	dayLabelEl.textContent = `${dayNameFull} • ${dateStr}`;


    const allSlots = {
        classTeacher: {
            start: subjects.classTeacher.start,
            end: subjects.classTeacher.end,
            time: subjects.classTeacher.time,
            label: "Class Teacher’s Period"
        },
        p1: periodTimes.p1,
        fruit: periodTimes.fruit,
        p2: periodTimes.p2,
        p3: periodTimes.p3,
        p4: periodTimes.p4,
        lunch: periodTimes.lunch,
        p5: periodTimes.p5,
        p6: periodTimes.p6
    };

    const nowMinutes = getNowMinutes();
    let activeKey = null;
    Object.entries(allSlots).forEach(([key, val]) => {
        const s = parseTimeToMinutes(val.start);
        const e = parseTimeToMinutes(val.end);
        if (nowMinutes >= s && nowMinutes < e) activeKey = key;
    });

    slots.forEach(slot => {
        const row = document.createElement("tr");

        if (slot.type === "classTeacher") {
            const info = subjects.classTeacher;
            const slotInfo = allSlots.classTeacher;

            if (activeKey === "classTeacher") {
                row.classList.add("current-slot");
            }

            row.innerHTML = `
                <td>Class Teacher</td>
                <td>${slotInfo.time}</td>
                <td>${info.name}</td>
                <td>${info.teacher}</td>
            `;
        } else if (slot.type === "period") {
            const pInfo = periodTimes[slot.slot];
            const sInfo = subjects[slot.subject];
            if (!pInfo || !sInfo) return;

            if (activeKey === slot.slot) {
                row.classList.add("current-slot");
            }

            row.innerHTML = `
                <td>${pInfo.label}</td>
                <td>${pInfo.time}</td>
                <td>${sInfo.name}</td>
                <td>${sInfo.teacher}</td>
            `;
        } else if (slot.type === "break") {
            const bInfo = periodTimes[slot.slot];
            if (!bInfo) return;

            if (activeKey === slot.slot) {
                row.classList.add("current-slot");
            }

            row.innerHTML = `
                <td>${bInfo.label}</td>
                <td>${bInfo.time}</td>
                <td>—</td>
                <td>—</td>
            `;
        }

        body.appendChild(row);
    });
}

function openTimetableModal() {
    const overlay = document.getElementById("timetable-modal");
    if (!overlay) return;

    const dayKey = getCurrentDayKey();
    buildTableForDay(dayKey);

    overlay.classList.add("show");
}

function closeTimetableModal() {
    const overlay = document.getElementById("timetable-modal");
    if (!overlay) return;
    overlay.classList.remove("show");
}

// ========= Init =========
document.addEventListener("DOMContentLoaded", () => {
    buildTimetable();

    const openBtn = document.getElementById("open-timetable");
    const closeBtn = document.getElementById("modal-close");
    const overlay = document.getElementById("timetable-modal");

    if (openBtn) {
        openBtn.addEventListener("click", (e) => {
            e.preventDefault();
            openTimetableModal();
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener("click", () => {
            closeTimetableModal();
        });
    }

    if (overlay) {
        overlay.addEventListener("click", (e) => {
            if (e.target === overlay) {
                closeTimetableModal();
            }
        });
    }
});

setInterval(updateActiveCard, 60000);
