const sidebar = document.querySelector(".sidebar");
const sidebarToggleBtn = document.querySelectorAll(".sidebar-toggle");
const themeToggleBtn = document.querySelector(".theme-toggle");
const themeTextEl = document.querySelector(".theme-text");
const themeiconEl = document.querySelector(".theme-icon");
const searchFormEl = document.querySelector(".search-form");

//updates the theme icon and text based on the current theme
const updateThemeText = () => {
    const isDark = document.body.classList.contains("dark-theme");
    themeTextEl.textContent = isDark ? "Dark Mode" : "Light Mode";
    themeiconEl.textContent = isDark ? "dark_mode" : "light_mode";
}

//Apply dark theme if saved or system prefers
const savedTheme = localStorage.getItem("theme");
const systemPrefersDark = window.matchMedia("(prefers-color-scheme:dark").matches;
const shouldUseDarkTheme = savedTheme === 'dark' || (!savedTheme && systemPrefersDark);

document.body.classList.toggle("dark-theme", shouldUseDarkTheme);

//toggle sidebar collapsed state on button click

sidebarToggleBtn.forEach((btn) => {
    btn.addEventListener("click", () => {
        sidebar.classList.toggle("collapsed");
        updateThemeText();
    })
});

searchFormEl.addEventListener("click", () => {
    if(sidebar.classList.contains("collapsed")) {
        sidebar.classList.remove("collapsed");
        searchFormEl.querySelector("input").focus();
    }
})

//toggle between themes on theme button click
themeToggleBtn.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-theme");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    updateThemeText();
})
