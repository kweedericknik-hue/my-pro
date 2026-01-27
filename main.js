/**
 * APP INITIALIZATION
 * Groups all logic into functional modules
 */
const DashboardApp = {
    init() {
        this.handleTime();
        this.handleRouting();
        this.renderCharts();
        this.renderCalendar();
    },

    // 1. TIME & GREETINGS
    handleTime() {
        const greetingEl = document.getElementById("greeting");
        const clockEl = document.getElementById("clock");
        
        const update = () => {
            const now = new Date();
            const hour = now.getHours();
            
            // Update Greeting
            greetingEl.textContent = hour < 12 ? "Good Morning 👋" : 
                                     hour < 18 ? "Good Afternoon 👋" : 
                                     "Good Evening 👋";
            
            // Update Clock
            clockEl.textContent = `${now.toLocaleDateString()} | ${now.toLocaleTimeString()}`;
        };

        update();
        setInterval(update, 1000);
    },

    // 2. NAVIGATION & ROUTING
    handleRouting() {
        const links = document.querySelectorAll(".sidebar nav a");
        const pages = document.querySelectorAll(".page");
        

        links.forEach(link => {
            link.addEventListener("click", (e) => {
                e.preventDefault();
                const targetPage = link.dataset.page;

                // Toggle Classes
                links.forEach(a => a.classList.remove("active"));
                pages.forEach(p => p.classList.remove("active"));

                link.classList.add("active");
                document.getElementById(targetPage).classList.add("active");
            });
        });
    },

    // 3. DATA VISUALIZATION
    renderCharts() {
        const ctx = document.getElementById("studentChart");
        if (!ctx) return;

        new Chart(ctx, {
            type: "pie",
            data: {
                labels: ["Primary", "Junior High", "Senior High"],
                datasets: [{
                    data: [500, 420, 320],
                    backgroundColor: ["#1e40af", "#16a34a", "#f59e0b"],
                    borderWidth: 2,
                    borderColor: "#ffffff"
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom' }
                }
            }
        });
    },

    // 4. CALENDAR LOGIC
    renderCalendar() {
        const calendar = document.getElementById("calendar");
        const monthYear = document.getElementById("monthYear");
        if (!calendar) return;

        const today = new Date();
        const year = today.getFullYear();
        const month = today.getMonth();

        const monthNames = [
            "January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
        ];

        // Set Month Title
        monthYear.textContent = `${monthNames[month]} ${year}`;
        calendar.innerHTML = "";

        // Render Day Headers
        ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].forEach(day => {
            const el = document.createElement("div");
            el.textContent = day;
            el.className = "day-name";
            calendar.appendChild(el);
        });

        // Calculate Dates
        const firstDayIndex = new Date(year, month, 1).getDay();
        const totalDays = new Date(year, month + 1, 0).getDate();

        // Fill Empty Slots
        for (let i = 0; i < firstDayIndex; i++) {
            calendar.appendChild(document.createElement("div"));
        }

        // Fill Days
        for (let day = 1; day <= totalDays; day++) {
            const el = document.createElement("div");
            el.textContent = day;
            if (day === today.getDate()) el.classList.add("today");
            calendar.appendChild(el);
        }
    }
};

// Start the app when DOM is ready
document.addEventListener("DOMContentLoaded", () => DashboardApp.init());