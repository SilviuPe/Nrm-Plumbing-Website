/* =========================================================
   NRM PLUMBING
   Website interactions
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* -------------------------------------------------------
     MOBILE MENU
     ------------------------------------------------------- */

  const mobileMenu = document.getElementById("mobileMenu");
  const navigation = document.getElementById("navigation");

  if (mobileMenu && navigation) {

    mobileMenu.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("active");

      mobileMenu.classList.toggle("active", isOpen);
      document.body.classList.toggle("menu-open", isOpen);

      mobileMenu.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );
    });


    // Close menu after clicking a navigation link
    navigation.querySelectorAll("a").forEach((link) => {

      link.addEventListener("click", () => {

        navigation.classList.remove("active");
        mobileMenu.classList.remove("active");
        document.body.classList.remove("menu-open");

        mobileMenu.setAttribute(
          "aria-label",
          "Open navigation"
        );

      });

    });

  }


  /* -------------------------------------------------------
     SMOOTH ANCHOR SCROLL
     ------------------------------------------------------- */

  document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener("click", (event) => {

      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") {
        return;
      }

      const target = document.querySelector(targetId);

      if (!target) {
        return;
      }

      event.preventDefault();

      const headerOffset = 20;

      const targetPosition =
        target.getBoundingClientRect().top +
        window.scrollY -
        headerOffset;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth"
      });

    });

  });


  /* -------------------------------------------------------
     SCROLL REVEAL
     ------------------------------------------------------- */

  const revealElements = document.querySelectorAll(
    ".section-label, " +
    ".section-heading, " +
    ".product-card, " +
    ".industry-item, " +
    ".bulk-box, " +
    ".contact-details, " +
    ".quote-box"
  );

  revealElements.forEach((element) => {
    element.classList.add("reveal");
  });


  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach((entry) => {

          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);

        });

      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -50px 0px"
      }
    );


    revealElements.forEach((element) => {
      revealObserver.observe(element);
    });

  } else {

    revealElements.forEach((element) => {
      element.classList.add("visible");
    });

  }


  /* -------------------------------------------------------
     STAGGER PRODUCT CARDS
     ------------------------------------------------------- */

  document.querySelectorAll(".product-card").forEach(
    (card, index) => {

      card.style.transitionDelay =
        `${Math.min(index * 70, 350)}ms`;

    }
  );


  /* -------------------------------------------------------
     STAGGER INDUSTRY ITEMS
     ------------------------------------------------------- */

  document.querySelectorAll(".industry-item").forEach(
    (item, index) => {

      item.style.transitionDelay =
        `${Math.min(index * 60, 300)}ms`;

    }
  );


  /* -------------------------------------------------------
     CURRENT YEAR
     ------------------------------------------------------- */

  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }


  /* -------------------------------------------------------
     QUOTE FORM
     ------------------------------------------------------- */

  const quoteForm = document.getElementById("quoteForm");
  const formSuccess = document.getElementById("formSuccess");

  if (quoteForm) {

    quoteForm.addEventListener("submit", (event) => {

      event.preventDefault();

      const formData = new FormData(quoteForm);

      const company =
        (formData.get("company") || "").trim();

      const name =
        (formData.get("name") || "").trim();

      const phone =
        (formData.get("phone") || "").trim();

      const email =
        (formData.get("email") || "").trim();

      const address =
        (formData.get("address") || "").trim();

      const requirements =
        (formData.get("requirements") || "").trim();


      /* Basic validation */

      if (!name || !phone || !email || !requirements) {

        if (formSuccess) {
          formSuccess.textContent =
            "Please complete all required fields.";
          formSuccess.classList.add("show");
        }

        return;
      }


      /* ---------------------------------------------------
         CREATE EMAIL
         --------------------------------------------------- */

      const subject =
        `NRM Plumbing Quote Request — ${name}`;


      const body = [

        "Hello NRM Plumbing,",
        "",
        "I would like to request a quotation.",
        "",
        "CUSTOMER DETAILS",
        "-------------------------",
        `Company: ${company || "N/A"}`,
        `Name: ${name}`,
        `Phone / Viber: ${phone}`,
        `Email: ${email}`,
        `Delivery Address: ${address || "N/A"}`,
        "",
        "REQUIREMENTS",
        "-------------------------",
        requirements,
        "",
        "Thank you.",
        "",
        "Sent via the NRM Plumbing website."

      ].join("\n");


      const mailto =
        "mailto:tradingnrm@yahoo.com" +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);


      /* ---------------------------------------------------
         OPEN EMAIL CLIENT
         --------------------------------------------------- */

      window.location.href = mailto;


      /* ---------------------------------------------------
         SUCCESS MESSAGE
         --------------------------------------------------- */

      if (formSuccess) {

        formSuccess.textContent =
          "Your inquiry has been prepared. Your email app should open now.";

        formSuccess.classList.add("show");

      }

    });

  }


  /* -------------------------------------------------------
     HEADER VISUAL STATE ON SCROLL
     ------------------------------------------------------- */

  const header = document.querySelector(".site-header");

  if (header) {

    const updateHeader = () => {

      if (window.scrollY > 50) {

        header.classList.add("scrolled");

      } else {

        header.classList.remove("scrolled");

      }

    };

    window.addEventListener(
      "scroll",
      updateHeader,
      { passive: true }
    );

    updateHeader();

  }


  /* -------------------------------------------------------
     PARALLAX HERO OBJECT
     ------------------------------------------------------- */

  const heroVisual = document.querySelector(".hero-visual");

  if (
    heroVisual &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {

    let ticking = false;

    const updateParallax = () => {

      const scrollY = window.scrollY;

      if (scrollY < window.innerHeight) {

        const pipes =
          heroVisual.querySelectorAll(".pipe");

        pipes.forEach((pipe, index) => {

          const movement =
            scrollY * (index === 0 ? 0.06 : -0.035);

          pipe.style.translate =
            `0 ${movement}px`;

        });

      }

      ticking = false;

    };


    window.addEventListener(
      "scroll",
      () => {

        if (!ticking) {

          window.requestAnimationFrame(
            updateParallax
          );

          ticking = true;

        }

      },
      { passive: true }
    );

  }


  /* -------------------------------------------------------
     ESCAPE KEY — CLOSE MOBILE MENU
     ------------------------------------------------------- */

  document.addEventListener("keydown", (event) => {

    if (event.key !== "Escape") {
      return;
    }

    if (!navigation || !mobileMenu) {
      return;
    }

    navigation.classList.remove("active");
    mobileMenu.classList.remove("active");
    document.body.classList.remove("menu-open");

    mobileMenu.setAttribute(
      "aria-label",
      "Open navigation"
    );

  });


  /* -------------------------------------------------------
     EXTERNAL LINKS
     ------------------------------------------------------- */

  document.querySelectorAll('a[target="_blank"]').forEach(
    (link) => {

      link.addEventListener("click", () => {

        link.setAttribute(
          "rel",
          "noopener noreferrer"
        );

      });

    }
  );


  /* -------------------------------------------------------
     LOG
     ------------------------------------------------------- */

  console.log(
    "%cNRM Plumbing",
    "font-size: 20px; font-weight: 800;"
  );

  console.log(
    "Website initialized successfully."
  );

});