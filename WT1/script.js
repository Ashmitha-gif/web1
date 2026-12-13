$(document).ready(function () {
    // 1. Persist Dark Mode across pages using localStorage
    if (localStorage.getItem("theme") === "dark") {
        $("body").addClass("dark-mode");
        $("#themeToggle").text("Light Mode");
    }

    $("#themeToggle").click(function () {
        $("body").toggleClass("dark-mode");
        const isDark = $("body").hasClass("dark-mode");
        localStorage.setItem("theme", isDark ? "dark" : "light");
        $(this).text(isDark ? "Light Mode" : "Dark Mode");
    });

    // 2. Collapsible Resume Sections using jQuery slideToggle
    $(".toggle-header").click(function () {
        $(this).next(".section-content").slideToggle(250);
    });

    // 3. Print / Save as PDF button
    $("#printBtn").click(function () {
        window.print();
    });
});