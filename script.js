document.addEventListener("DOMContentLoaded", function () {

    // ===== Vanta Background =====
    VANTA.NET({
        el: "#vanta-bg",
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200,
        minWidth: 200,
        color: 0x58a6ff,
        backgroundColor: 0x0d1117,
        points: 8,
        maxDistance: 16,
        spacing: 28
    });

    // ===== Typing Animation =====
    new Typed("#typing", {
        strings: [
            "Computer Science Undergraduate",
            "Full Stack Developer",
            "Python Developer",
            "Digital Marketing Enthusiast",
            "AI Enthusiast"
        ],
        typeSpeed: 80,
        backSpeed: 50,
        backDelay: 1500,
        loop: true
    });

    // ===== Mobile Nav Toggle =====
    const navToggle = document.getElementById("navToggle");
    const navMenu = document.getElementById("navMenu");

    if (navToggle && navMenu) {
        navToggle.addEventListener("click", function () {
            navMenu.classList.toggle("open");
        });

        // Close the mobile menu after clicking a link
        navMenu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navMenu.classList.remove("open");
            });
        });
    }

    // ===== Nav Shrink + Active Link on Scroll =====
    const nav = document.querySelector("nav");
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll("nav ul li a");
// ===== Back To Top Button =====
    const backToTop = document.getElementById("backToTop");

    function onScroll() {
        // Shrink nav after scrolling down a bit
        if (window.scrollY > 40) {
            nav.classList.add("scrolled");
        } else {
            nav.classList.remove("scrolled");
        }

        // Highlight the nav link matching the section in view
        let currentSection = "";
        sections.forEach(function (section) {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute("id");
            }
        });

        navLinks.forEach(function (link) {
            link.classList.remove("active");
            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active");
            }
        });

        // Back to top button visibility
        if (window.scrollY > 500) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }
    }

    window.addEventListener("scroll", onScroll);
    onScroll();

    
    backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // ===== Scroll Reveal Animations (fade/slide in on scroll) =====
    const revealEls = document.querySelectorAll(".reveal-up, .reveal-left, .reveal-right");

    // Stagger cards within the same grid/flex container
    const groups = {};
    revealEls.forEach(function (el) {
        const parent = el.parentElement;
        if (!groups[parent]) {
            groups[parent] = [];
        }
        const index = groups[parent].length;
        el.style.setProperty("--i", index);
        groups[parent].push(el);
    });

    const revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealEls.forEach(function (el) {
        revealObserver.observe(el);
    });

    // ===== Animated Stat Counters =====
    const counters = document.querySelectorAll(".counter");

    function animateCounter(el) {
        const target = parseInt(el.getAttribute("data-target"), 10);
        const duration = 1500;
        const startTime = performance.now();

        function update(now) {
            const progress = Math.min((now - startTime) / duration, 1);
            const value = Math.floor(progress * target);
            el.textContent = value;
            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = target;
            }
        }

        requestAnimationFrame(update);
    }

    const counterObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });

    counters.forEach(function (counter) {
        counterObserver.observe(counter);
    });
// ===== Hide Preloader =====
window.addEventListener("load", function () {

    const preloader = document.getElementById("preloader");

    setTimeout(function () {

        preloader.style.opacity = "0";

        setTimeout(function () {

            preloader.style.display = "none";

        },800);

    },1800);

});
});
