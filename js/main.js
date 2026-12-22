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

  /* ---------- Chat helper ----------
     Answers are fixed text taken from this website. The helper runs in the
     browser only: it makes no network requests, sets no cookies and does not
     save what the visitor types. Other questions go to the contact form. */
  if (document.body) {
    var chatContactHref = document.getElementById("contact-form")
      ? "#contact-form"
      : "contact.html#contact-form";

    var chatAnswers = [
      {
        id: "pricing",
        terms: ["price", "prices", "pricing", "cost", "costs", "budget", "rate", "rates", "quote", "estimate", "charge", "fee", "fees", "expensive", "how much"],
        text: "As a guide: a marketing website usually starts around \u20b91,00,000, a custom software or app build around \u20b94,00,000, and AI automation usually starts with a fixed-fee pilot under \u20b91,50,000. You get a written, itemised estimate before anything starts. <a href=\"{{contact}}\">Ask for an estimate</a>."
      },
      {
        id: "timeline",
        terms: ["how long", "timeline", "how many weeks", "duration", "deadline", "weeks", "time take", "take to build", "how soon", "delivery time"],
        text: "Websites usually take three to five weeks. Software and app products usually take eight to twelve weeks for a first release. We reply to new enquiries within one working day."
      },
      {
        id: "process",
        terms: ["process", "how do you work", "how you work", "engagement", "sprint", "sprints", "stages", "steps", "fixed scope", "dedicated team", "audit", "rescue", "milestone", "milestones"],
        text: "We work in four stages: Discover, Design, Build, then Launch and support. You can work with us on a fixed-scope project, a dedicated monthly team, or an audit and rescue of an existing product. <a href=\"services.html\">See the engagement models</a>."
      },
      {
        id: "work",
        terms: ["work", "case study", "case studies", "project", "projects", "portfolio", "examples", "showcase", "motor flow", "gnc", "clients", "industries"],
        text: "Two case studies are on the site. <strong>Motor Flow</strong> is a motor insurance platform for policy issuance, renewals and claims tracking. <strong>GnC Signal</strong> is a crypto market prediction website with live market data and signals. <a href=\"work.html\">See our work</a>."
      },
      {
        id: "ownership",
        terms: ["own", "ownership", "who owns", "source code", "intellectual property", "ip", "accounts"],
        text: "You own everything. Source code, infrastructure and accounts are yours, and design files are handed over at the end. <a href=\"about.html\">How we work</a>."
      },
      {
        id: "support",
        terms: ["support", "maintenance", "after launch", "after the launch", "post launch", "bugs", "monitoring", "maintain"],
        text: "Every project includes a support window for fixes. After that, you can move to a monthly support plan for monitoring, small improvements and new features. <a href=\"{{contact}}\">Ask about support</a>."
      },
      {
        id: "contact",
        terms: ["contact", "email", "phone", "call", "calling", "talk", "reach", "number", "whatsapp", "enquiry", "enquire", "hire", "start a project", "meeting", "book", "address", "office"],
        text: "Email <a href=\"mailto:info@stepindigitech.com\">info@stepindigitech.com</a> or call <a href=\"tel:+919958000222\">+91 99580 00222</a>, Monday to Friday, 9:30 to 18:30 IST. Or <a href=\"{{contact}}\">send the enquiry form</a>. We reply within one working day."
      },
      {
        id: "privacy",
        terms: ["privacy", "personal data", "data", "consent", "cookie", "cookies", "dpdp", "delete my", "keep my", "gdpr"],
        text: "We use the details you send only to answer your enquiry, with your consent. This site sets no cookies. Enquiries are kept for 24 months, and you can ask us to delete your data at any time. <a href=\"privacy.html\">Read the privacy notice</a>."
      },
      {
        id: "ai",
        terms: ["ai", "artificial intelligence", "automation", "automate", "chatbot", "chatbots", "bot", "llm", "workflow", "workflows", "rpa", "machine learning"],
        text: "Our AI Automation service covers workflow automation, document and invoice data extraction, support assistants trained on your own content, LLM integrations with guardrails, and reporting pipelines. <a href=\"services.html#ai\">See AI Automation</a>."
      },
      {
        id: "location",
        terms: ["where", "location", "located", "based", "country", "city", "outside india", "international", "usa", "uk", "uae", "australia", "abroad", "global", "timezone", "time zone", "overseas"],
        text: "We are based in India. We work with teams in India and abroad, including the US, UK, UAE and Australia. <a href=\"about.html\">About StepinDigitech</a>."
      },
      {
        id: "about",
        terms: ["about", "who are you", "company", "team", "founded", "story", "experience", "values", "studio"],
        text: "StepinDigitech is a small, senior software studio based in India. We are engineers and designers who build software, websites, apps and AI automation for startups, mid-market companies and in-house product teams. <a href=\"about.html\">Read about us</a>."
      },
      {
        id: "tech",
        terms: ["technology", "technologies", "stack", "tools", "language", "languages", "framework", "frameworks", "react", "node", "python", "flutter", "dotnet", ".net", "openai", "aws", "postgresql"],
        text: "The stack changes with the problem. We work with React, Next.js, Node.js, Python, .NET, Flutter, React Native, Swift, Kotlin, PostgreSQL, Firebase, OpenAI and AWS. <a href=\"services.html\">See the services</a>."
      },
      {
        id: "services",
        terms: ["service", "services", "what do you do", "what can you do", "what do you build", "offer", "capabilities", "products", "solutions", "software", "website", "web development", "app", "apps", "mobile"],
        text: "We work in four areas: <strong>Software Development</strong> (custom platforms, internal tools, APIs), <strong>Website Development</strong> (marketing sites and storefronts), <strong>App Development</strong> (iOS and Android) and <strong>AI Automation</strong> (workflows, document processing and assistants). <a href=\"services.html\">See all services</a>."
      },
      {
        id: "hello",
        terms: ["hi", "hello", "hey", "namaste", "good morning", "good afternoon", "good evening"],
        text: "Hello. Ask me about our services, pricing, timelines, our work, or how to reach us."
      },
      {
        id: "thanks",
        terms: ["thanks", "thank you", "great", "ok", "okay", "bye", "goodbye"],
        text: "You are welcome. If you want to talk about a project, <a href=\"{{contact}}\">send us the form</a> or email <a href=\"mailto:info@stepindigitech.com\">info@stepindigitech.com</a>."
      }
    ];

    var chatHasTerm = function (text, term) {
      if (/^[a-z0-9]+$/.test(term)) {
        return new RegExp("\\b" + term + "\\b").test(text);
      }
      return text.indexOf(term) !== -1;
    };

    var chatFindAnswer = function (question) {
      var q = " " + question.toLowerCase().replace(/[^a-z0-9.\s]/g, " ").replace(/\s+/g, " ") + " ";
      var best = null;
      var bestScore = 0;
      chatAnswers.forEach(function (answer) {
        var score = 0;
        answer.terms.forEach(function (term) {
          if (chatHasTerm(q, term)) {
            score += term.length;
          }
        });
        if (score > bestScore) {
          bestScore = score;
          best = answer;
        }
      });
      return best;
    };

    var chatRoot = document.createElement("div");
    chatRoot.className = "chat";
    chatRoot.innerHTML =
      '<button class="chat-launcher" type="button" aria-label="Open chat helper" aria-expanded="false" aria-controls="chat-panel">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H5l-2 2V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8z"/></svg>' +
      '</button>' +
      '<section class="chat-panel" id="chat-panel" role="dialog" aria-label="Site helper" hidden>' +
        '<header class="chat-panel__head">' +
          '<div><strong>StepinDigitech helper</strong><span>Answers from this website</span></div>' +
          '<button class="chat-panel__close" type="button" aria-label="Close chat helper">&times;</button>' +
        '</header>' +
        '<div class="chat-panel__log" aria-live="polite"></div>' +
        '<div class="chat-panel__chips"></div>' +
        '<form class="chat-panel__form">' +
          '<input class="chat-panel__input" type="text" maxlength="200" autocomplete="off" aria-label="Ask a question" placeholder="Ask a question\u2026">' +
          '<button class="chat-panel__send" type="submit" aria-label="Send question"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></button>' +
        '</form>' +
        '<a class="chat-panel__contact" href="' + chatContactHref + '">Go to the contact form</a>' +
      '</section>';
    document.body.appendChild(chatRoot);

    var chatLauncherEl = chatRoot.querySelector(".chat-launcher");
    var chatPanel = chatRoot.querySelector(".chat-panel");
    var chatLog = chatRoot.querySelector(".chat-panel__log");
    var chatChips = chatRoot.querySelector(".chat-panel__chips");
    var chatForm = chatRoot.querySelector(".chat-panel__form");
    var chatInput = chatRoot.querySelector(".chat-panel__input");
    var chatClose = chatRoot.querySelector(".chat-panel__close");

    var chatOpen = function (open) {
      chatPanel.hidden = !open;
      chatLauncherEl.setAttribute("aria-expanded", open ? "true" : "false");
      chatRoot.classList.toggle("is-open", open);
      if (open) {
        chatLog.scrollTop = chatLog.scrollHeight;
        if (window.matchMedia && window.matchMedia("(min-width: 600px)").matches) {
          chatInput.focus();
        }
      }
    };

    var chatAdd = function (who, content, asText) {
      var bubble = document.createElement("div");
      bubble.className = "chat-msg chat-msg--" + who;
      if (asText) {
        bubble.textContent = content;
      } else {
        bubble.innerHTML = content.replace(/\{\{contact\}\}/g, chatContactHref);
      }
      chatLog.appendChild(bubble);
      chatLog.scrollTop = chatLog.scrollHeight;
    };

    var chatReply = function (question) {
      var answer = chatFindAnswer(question);
      if (answer) {
        chatAdd("bot", answer.text, false);
      } else {
        chatAdd(
          "bot",
          "I do not have that answer on this website yet. Send your question through the <a href=\"{{contact}}\">contact form</a> and we will reply within one working day. You can also email <a href=\"mailto:info@stepindigitech.com\">info@stepindigitech.com</a> or call <a href=\"tel:+919958000222\">+91 99580 00222</a>.",
          false
        );
      }
    };

    chatAdd(
      "bot",
      "Hello. I answer common questions about StepinDigitech using text from this website: services, pricing, timelines, our work and contact details. I do not save your messages. What would you like to know?",
      true
    );

    var chatChipList = [
      { label: "Services", id: "services" },
      { label: "Pricing", id: "pricing" },
      { label: "How long?", id: "timeline" },
      { label: "Our work", id: "work" },
      { label: "Contact", id: "contact" }
    ];

    chatChipList.forEach(function (chip) {
      var chipButton = document.createElement("button");
      chipButton.type = "button";
      chipButton.className = "chat-chip";
      chipButton.textContent = chip.label;
      chipButton.addEventListener("click", function () {
        chatAdd("user", chip.label, true);
        var match = null;
        chatAnswers.forEach(function (answer) {
          if (answer.id === chip.id) match = answer;
        });
        if (match) chatAdd("bot", match.text, false);
      });
      chatChips.appendChild(chipButton);
    });

    chatForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var question = (chatInput.value || "").trim();
      if (!question) return;
      chatInput.value = "";
      chatAdd("user", question, true);
      chatReply(question);
    });

    chatLauncherEl.addEventListener("click", function () {
      chatOpen(chatPanel.hidden);
    });

    chatClose.addEventListener("click", function () {
      chatOpen(false);
      chatLauncherEl.focus();
    });

    chatPanel.addEventListener("click", function (event) {
      if (event.target && event.target.closest && event.target.closest("a")) {
        chatOpen(false);
      }
    });

    chatRoot.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !chatPanel.hidden) {
        chatOpen(false);
        chatLauncherEl.focus();
      }
    });
  }
})();
