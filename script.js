
/* ==========================================
   VDK INFOTECH - JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // ELEMENT REFERENCES

    const header = document.getElementById("header");

    const menuToggle = document.getElementById("menuToggle");

    const navMenu = document.getElementById("navMenu");

    const navLinks = document.querySelectorAll(".nav-link");


    // ======================================
    // 1. STICKY HEADER ANIMATION
    // ======================================

    window.addEventListener("scroll", function () {

        if (window.scrollY > 40) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    });


    // ======================================
    // 2. MOBILE MENU OPEN / CLOSE
    // ======================================

    menuToggle.addEventListener("click", function () {

        navMenu.classList.toggle("show");

        menuToggle.classList.toggle("open");

        const isOpen = navMenu.classList.contains("show");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });


    // ======================================
    // 3. CLOSE MENU AFTER CLICKING A LINK
    // ======================================

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navMenu.classList.remove("show");

            menuToggle.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        });

    });


    // ======================================
    // 4. SCROLL REVEAL ANIMATION
    // ======================================

    const revealElements = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver(

        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


    revealElements.forEach(function (element) {

        revealObserver.observe(element);

    });


    // ======================================
    // 5. ACTIVE NAVIGATION LINK
    // ======================================

    const sections = document.querySelectorAll("main section[id]");

    const sectionObserver = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    const currentId = entry.target.id;

                    navLinks.forEach(function (link) {

                        link.classList.remove("active");

                        if (
                            link.getAttribute("href") ===
                            "#" + currentId
                        ) {

                            link.classList.add("active");

                        }

                    });

                }

            });

        },

        {
            rootMargin: "-35% 0px -55% 0px"
        }

    );


    sections.forEach(function (section) {

        sectionObserver.observe(section);

    });


    // ======================================
    // 6. CLOSE MOBILE MENU ON OUTSIDE CLICK
    // ======================================

    document.addEventListener("click", function (event) {

        const clickedInsideMenu = navMenu.contains(event.target);

        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {

            navMenu.classList.remove("show");

            menuToggle.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

        }

    });


    // ======================================
    // 7. CLOSE MOBILE MENU ON ESCAPE
    // ======================================

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            navMenu.classList.remove("show");

            menuToggle.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

        }

    });


    console.log("VDK InfoTech website initialized successfully.");

});




/* ================= CONTACT FORM ================= */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const phone = document.getElementById("contactPhone").value.trim();
        const subject = document.getElementById("contactSubject").value;
        const message = document.getElementById("contactMessage").value.trim();

        const feedback = document.getElementById("contactFeedback");

        const emailSubject = encodeURIComponent(subject + " - " + name);

        const emailBody = encodeURIComponent(
            "Contact Enquiry\n\n" +
            "Name: " + name + "\n" +
            "Email: " + email + "\n" +
            "Phone: " + phone + "\n" +
            "Subject: " + subject + "\n\n" +
            "Message:\n" + message
        );

        feedback.textContent =
            "Opening your email application. Please send your message.";

        window.location.href =
            "mailto:info@vdkinfotech.co.in?subject=" +
            emailSubject + "&body=" + emailBody;

    });

}
