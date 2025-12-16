// ========= TEST STATE =========
const testState = {
    useTest: false,
    dayOverride: null,   // "mon" | "tue" ... or null
    timeOverride: null   // minutes since midnight or null
};

// Override helpers used by main script
function getNowMinutes() {
    if (testState.useTest && testState.timeOverride != null) {
        return testState.timeOverride;
    }
    const now = new Date();
    return now.getHours() * 60 + now.getMinutes();
}

function getCurrentDayKey() {
    if (testState.useTest && testState.dayOverride) {
        return testState.dayOverride;
    }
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

// ========= Testing controls =========
function setupTestControls() {
    const daySelect = document.getElementById("test-day");
    const timeInput = document.getElementById("test-time");
    const applyBtn = document.getElementById("test-apply");
    const resetBtn = document.getElementById("test-reset");
    if (!daySelect || !timeInput || !applyBtn || !resetBtn) return;

    applyBtn.addEventListener("click", () => {
        const dayVal = daySelect.value;
        const timeVal = timeInput.value; // "HH:MM"

        testState.useTest = true;

        testState.dayOverride = (dayVal === "auto") ? null : dayVal;
        testState.timeOverride = timeVal ? parseTimeToMinutes(timeVal) : null;

        const targetDay = getCurrentDayKey();
        const dayTabs = document.querySelectorAll(".day-tab");
        const dayGroups = document.querySelectorAll(".day-group");

        dayTabs.forEach(tab => {
            tab.classList.toggle("active", tab.dataset.day === targetDay);
        });
        dayGroups.forEach(group => {
            group.style.display = group.dataset.day === targetDay ? "grid" : "none";
        });

        updateActiveCard();
    });

    resetBtn.addEventListener("click", () => {
        testState.useTest = false;
        testState.dayOverride = null;
        testState.timeOverride = null;

        const currentDayKey = getCurrentDayKey();
        const dayTabs = document.querySelectorAll(".day-tab");
        const dayGroups = document.querySelectorAll(".day-group");

        dayTabs.forEach(tab => {
            tab.classList.toggle("active", tab.dataset.day === currentDayKey);
        });
        dayGroups.forEach(group => {
            group.style.display = group.dataset.day === currentDayKey ? "grid" : "none";
        });

        updateActiveCard();
    });
}

document.addEventListener("DOMContentLoaded", setupTestControls);
