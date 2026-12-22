/* StepinDigitech — small progressive enhancements */
(function () {
  "use strict";

  /* Mobile navigation */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Year in footer */
  var year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  /* Scroll reveal */
  var revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -60px 0px", threshold: 0.12 }
      );
      revealEls.forEach(function (el) { observer.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    }
  }

  /* Contact form -> posted to Web3Forms, which emails info@stepindigitech.com.
     The visitor stays on the page and no email app opens. */
  var form = document.getElementById("contact-form");
  if (form) {
    var status = document.getElementById("form-status");
    var button = form.querySelector("button[type=submit]");
    var buttonLabel = button ? button.innerHTML : "";

    var showStatus = function (text, isError) {
      if (!status) return;
      status.textContent = text;
      status.classList.add("is-visible");
      if (isError) {
        status.classList.add("is-error");
      } else {
        status.classList.remove("is-error");
      }
    };

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      /* Honeypot: people never see this field, so a tick means a bot. */
      var honey = form.elements.botcheck;
      if (honey && honey.checked) {
        return;
      }

      var endpoint = form.getAttribute("action");
      var payload = {
        access_key: (form.elements.access_key.value || "").trim(),
        subject:
          "New project enquiry — " +
          (form.elements.service.value || "General enquiry"),
        from_name: "StepinDigitech website",
        name: (form.elements.name.value || "").trim(),
        email: (form.elements.email.value || "").trim(),
        company: (form.elements.company.value || "").trim() || "Not given",
        service: form.elements.service.value || "General enquiry",
        budget: form.elements.budget.value || "Not specified",
        message: (form.elements.message.value || "").trim(),
        consent: "Yes — privacy notice accepted"
      };

      if (button) {
        button.disabled = true;
        button.textContent = "Sending…";
      }
      showStatus("Sending your enquiry…", false);

      fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      })
        .then(function (response) {
          return response.json();
        })
        .then(function (result) {
          /* The service answers true or "true", so accept both. */
          var ok = result && (result.success === true || result.success === "true");
          if (!ok) {
            throw new Error((result && result.message) || "Send failed");
          }
          form.reset();
          showStatus(
            "Thank you, your enquiry is on its way to info@stepindigitech.com. We reply within one working day.",
            false
          );
        })
        .catch(function (error) {
          /* The key in the form must be replaced once; say so in the console only. */
          if (window.console && console.warn) {
            console.warn("Enquiry form failed:", error && error.message);
          }
          showStatus(
            "We could not send that. Please try again, or email info@stepindigitech.com or call +91 99580 00222.",
            true
          );
        })
        .then(function () {
          if (button) {
            button.disabled = false;
            button.innerHTML = buttonLabel;
          }
        });
    });
  }
})();
