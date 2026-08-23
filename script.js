/* =========================================================
   CAF MORENO
   SCRIPT.JS
   ========================================================= */


/* =========================================================
   MENU MOBILE
   ========================================================= */

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

if (menuButton && navLinks) {

    menuButton.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        document.body.classList.toggle("menu-open", isOpen);

        menuButton.setAttribute(
            "aria-expanded",
            isOpen
        );

        menuButton.setAttribute(
            "aria-label",
            isOpen
                ? "Chiudi il menu"
                : "Apri il menu"
        );

        menuButton.textContent = isOpen
            ? "×"
            : "☰";

    });


    /* Chiude il menu quando si clicca su un link */

    const links = navLinks.querySelectorAll("a");

    links.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            document.body.classList.remove("menu-open");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

            menuButton.setAttribute(
                "aria-label",
                "Apri il menu"
            );

            menuButton.textContent = "☰";

        });

    });

}


/* =========================================================
   HEADER ALLO SCROLL
   ========================================================= */

const header = document.querySelector(".header");


function updateHeader() {

    if (!header) return;

    if (window.scrollY > 30) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

}


window.addEventListener(
    "scroll",
    updateHeader,
    { passive: true }
);


updateHeader();


/* =========================================================
   ANIMAZIONI ALLO SCROLL
   ========================================================= */

const revealElements =
    document.querySelectorAll(".reveal");


if ("IntersectionObserver" in window) {

    const revealObserver =
        new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("active");

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

} else {

    /* Fallback per browser meno recenti */

    revealElements.forEach(element => {

        element.classList.add("active");

    });

}


/* =========================================================
   ANNO AUTOMATICO NEL FOOTER
   ========================================================= */

const yearElement =
    document.getElementById("year");


if (yearElement) {

    yearElement.textContent =
        new Date().getFullYear();

}


/* =========================================================
   CHIUSURA MENU CON TASTO ESC
   ========================================================= */

document.addEventListener("keydown", event => {

    if (event.key !== "Escape") return;

    if (!navLinks || !menuButton) return;

    if (navLinks.classList.contains("active")) {

        navLinks.classList.remove("active");

        document.body.classList.remove("menu-open");

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );

        menuButton.setAttribute(
            "aria-label",
            "Apri il menu"
        );

        menuButton.textContent = "☰";

    }

});


/* =========================================================
   SMOOTH SCROLL
   ========================================================= */

const internalLinks =
    document.querySelectorAll(
        'a[href^="#"]'
    );


internalLinks.forEach(link => {

    link.addEventListener("click", event => {

        const targetId =
            link.getAttribute("href");

        if (
            !targetId ||
            targetId === "#"
        ) {
            return;
        }


        const target =
            document.querySelector(targetId);


        if (!target) {
            return;
        }


        event.preventDefault();


        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});


/* =========================================================
   PREVENZIONE CLICK SU LINK NON DISPONIBILI
   ========================================================= */

const emptyLinks =
    document.querySelectorAll(
        'a[href="#"]'
    );


emptyLinks.forEach(link => {

    link.addEventListener("click", event => {

        event.preventDefault();

    });

});


/* =========================================================
   CONSOLE
   ========================================================= */

console.log(
    "CAF Moreno — Sito web caricato correttamente."
);