(() => {
    const STORAGE_KEY = "countdown-settings";
    const DEFAULT = { name: "New Year 2027", date: "2027-01-01T00:00" };

    const labelEl = document.getElementById("countdown-label");
    const timeEl = document.getElementById("countdown-time");
    const form = document.getElementById("countdown-form");
    const nameIn = document.getElementById("countdown-name");
    const dateIn = document.getElementById("countdown-date");
    const resetBtn = document.getElementById("countdown-reset");

    const pad = (n) => String(n).padStart(2,"0");

    function load() {
        try{
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
            if(saved && saved.date && !isNaN(new Date(saved.date))) return saved;
        } catch(e) {}
        return{...DEFAULT};
    }
    function save(settings) {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(settings)); }
        catch(e) {}
    }
    let settings = load();

    function applySettings() {
        labelEl.textContent = settings.name || "Countdown";
        nameIn.value = settings.name;
        dateIn.value = settings.date;
    }
    function tick() {
        const diff = new Date(settings.date) - new Date();
        if (diff <= 0) {
            timeEl.textContent = "It's Here!!";
            return;
        }
        const d = Math.floor(diff / 86400000);
        const h = Math.floor(diff / 3600000) % 24;
        const m = Math.floor(diff / 60000) % 60;
        const s = Math.floor(diff / 1000) % 60;
        timeEl.textContent = `${d}d ${pad(h)}h ${pad(m)}m ${pad(s)}s`;
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!dateIn.value) return;
        settings = { name: nameIn.value.trim(), date: dateIn.value };
        save(settings);
        applySettings();
        tick();

    });

    resetBtn.addEventListener("click", () => {
        settings = {...DEFAULT};
        try { localStorage.removeItem(STORAGE_KEY); } catch(e) {}
        applySettings();
        tick(); });
        setInterval(tick, 1000);
    
})();