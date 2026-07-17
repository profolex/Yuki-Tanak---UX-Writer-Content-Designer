/* ==========================================================================
   INTERACTIVE MAKEOVER DATA
   ========================================================================== */
const makeoverData = {
  onboarding: {
    before: `
      <div class="mockup-form-group">
        <label class="mockup-label">Password</label>
        <input type="password" class="mockup-input" disabled value="••••••••">
        <p class="mockup-tip mockup-tip-error">Please input your password. It must contain at least 8 characters, one number, and one symbol.</p>
      </div>
      <div class="mockup-actions">
        <button class="mockup-btn" disabled>Cancel</button>
        <button class="mockup-btn mockup-btn-primary" disabled>Submit</button>
      </div>
    `,
    after: `
      <div class="mockup-form-group">
        <label class="mockup-label">Create a password</label>
        <input type="password" class="mockup-input" disabled value="••••••••">
        <p class="mockup-tip mockup-tip-success">Use 8+ characters, including a number and a symbol to keep your account secure.</p>
      </div>
      <div class="mockup-actions">
        <button class="mockup-btn" disabled>Back</button>
        <button class="mockup-btn mockup-btn-indigo" disabled>Create account</button>
      </div>
    `,
    explanations: [
      "Replaced passive request ('Please input') with direct action verb ('Create a password').",
      "Streamlined character conditions list from 11 words to 9 words, reducing user cognitive load and scan time.",
      "Replaced generic, engineering-led 'Submit' button with benefit-driven CTA 'Create account'.",
      "Added helpful context ('to keep your account secure') to explain the 'why' behind password requirements."
    ]
  },
  error: {
    before: `
      <div class="mockup-alert mockup-alert-error">
        <div class="mockup-alert-title">Error 500: Database Connection Failure</div>
        <p class="mockup-alert-desc">Request cancelled. Contact your system administrator for details.</p>
      </div>
      <div class="mockup-actions">
        <button class="mockup-btn" disabled>Retry</button>
      </div>
    `,
    after: `
      <div class="mockup-alert mockup-alert-indigo">
        <div class="mockup-alert-title font-indigo">We couldn’t charge your card</div>
        <p class="mockup-alert-desc">We’re having trouble connecting to our payment processor. Your details are safe—please check your connection or try again in a few minutes.</p>
      </div>
      <div class="mockup-actions">
        <button class="mockup-btn mockup-btn-indigo" disabled>Try charging card again</button>
      </div>
    `,
    explanations: [
      "Removed technical developer jargon ('Error 500', 'Database Failure') that creates user anxiety.",
      "Addressed immediate user concern by leading with clear impact ('We couldn't charge your card').",
      "Reassured user security with a trust anchor ('Your details are safe').",
      "Provided actionable next steps ('check your connection', 'try again shortly') rather than a dead-end support escalation."
    ]
  },
  recovery: {
    before: `
      <div class="mockup-form-group">
        <div class="mockup-alert mockup-alert-error" style="background:#E2E8F0; border-color:#CBD5E1;">
          <div class="mockup-alert-title" style="color:#121212;">Reset Login Credentials</div>
          <p class="mockup-alert-desc" style="color:#4A5568;">In order to reset your login credentials, please verify your email address. An email has been sent. Follow the instructions.</p>
        </div>
      </div>
      <div class="mockup-actions">
        <button class="mockup-btn" disabled>Done</button>
      </div>
    `,
    after: `
      <div class="mockup-form-group">
        <div class="mockup-alert mockup-alert-indigo">
          <div class="mockup-alert-title font-indigo">Check your inbox</div>
          <p class="mockup-alert-desc">We sent a verification link to your email. If you don't see it within 2 minutes, check your spam or click resend below.</p>
        </div>
      </div>
      <div class="mockup-actions">
        <button class="mockup-btn" disabled>Resend link</button>
        <button class="mockup-btn mockup-btn-indigo" disabled>Go to Gmail</button>
      </div>
    `,
    explanations: [
      "Avoided clinical, cold jargon ('Reset Login Credentials', 'In order to') in favor of conversational, direct copy.",
      "Managed expectations by stating email arrival timing ('within 2 minutes') to avoid unnecessary spamming.",
      "Provided explicit fallback actions ('check spam', 'resend link') directly in the path of the user.",
      "Turned a generic success modal into a helpful routing center with action buttons."
    ]
  }
};

/* ==========================================================================
   PROJECTS DATA
   ========================================================================== */
const projectsData = {
  clearpath: {
    category: "Case Study",
    title: "ClearPath Onboarding Rewrite",
    tools: ["Figma", "UX Writing", "Usability Testing", "Journey Mapping"],
    impact: [
      { num: "+18%", lbl: "Completion Rate" },
      { num: "4.8/5", lbl: "Ease of Onboarding Score" },
      { num: "-32%", lbl: "Clarification Queries" }
    ],
    problem: `
      ClearPath’s mobile app was experiencing a high drop-off rate (34%) during the initial profile setup. 
      A UX audit revealed that users felt overwhelmed by legal disclosures and multiple text fields. The onboarding 
      flow used legalistic, dense language that made users nervous about entering personal details.
    `,
    approach: `
      1. <strong>Content Audit:</strong> Evaluated every screen in the onboarding sequence to rank complexity.
      2. <strong>A/B Testing:</strong> Formulated two copy directions: a professional, structured voice vs. a friendly, plain-language voice.
      3. <strong>Card Sorting & Tree Testing:</strong> Reorganized information architecture to group similar fields, reducing screen count from 8 to 5 steps.
      4. <strong>Usability Interviews:</strong> Tested copy variants with 15 target users to record comprehension and task completion speed.
    `,
    solution: `
      We redesigned the onboarding sequence using a "progressive disclosure" framework:
      <ul>
        <li><strong>Original:</strong> "In order to access the features, you are legally required to verify your location. GPS logs will be recorded."</li>
        <li><strong>Redesigned:</strong> "Enable location to find services near you. Your data is encrypted and private."</li>
      </ul>
      By explaining the immediate value of location permission, user trust increased, leading to an immediate boost in permission grant rates.
    `
  },
  calmstatus: {
    category: "Case Study",
    title: "CalmStatus Error System",
    tools: ["Content Strategy", "Style Guide", "Info Architecture", "Error Messaging"],
    impact: [
      { num: "-29%", lbl: "Support Tickets" },
      { num: "94%", lbl: "User Recovery Rate" },
      { num: "0.2s", lbl: "Scanning speed improvement" }
    ],
    problem: `
      Productivity platform CalmStatus suffered from high support volume related to failed integration actions. 
      Error alerts were engineer-centric, displaying raw database fault strings (e.g., "Fault code: 0x9812-B") 
      with no guidance. This left users confused, leading to repeat clicks and immediate support ticket creation.
    `,
    approach: `
      1. <strong>Error Database Review:</strong> Catalogued 140+ active error triggers across the platform.
      2. <strong>Error Categorization:</strong> Sorted errors into three types: User-Fixable (e.g. invalid input), System-Transient (e.g. API down), and System-Fatal (e.g. account deleted).
      3. <strong>Template Formulation:</strong> Created a strict 3-part framework for all error copy: What happened, why it matters, and how to recover.
      4. <strong>Figma component integration:</strong> Provided design teams with pre-validated error card templates.
    `,
    solution: `
      Implemented the new standardized copy system across all critical platform flows.
      <ul>
        <li><strong>Original:</strong> "Error: File format invalid. Process terminated."</li>
        <li><strong>Redesigned:</strong> "We only support JPEG and PNG files under 5MB. Please check your file size and try uploading again."</li>
      </ul>
      By giving actionable constraints, users immediately resolved formatting mistakes without contacting support.
    `
  },
  voicedeck: {
    category: "Content System",
    title: "Voice Deck for Product Teams",
    tools: ["Voice Guidelines", "Content Audit", "Workshop Facilitation", "Localization"],
    impact: [
      { num: "2x", lbl: "Review Speeds" },
      { num: "100%", lbl: "Team Alignment" },
      { num: "80%", lbl: "Localization readiness" }
    ],
    problem: `
      As Mira Health Apps scaled its engineering team from 20 to 120 developers, product vocabulary became highly fragmented. 
      Different modules used varying labels for identical actions (e.g. "Save", "Submit", "Update", "Confirm"), 
      confusing users and slowing down localization partners adapting content for diverse regions.
    `,
    approach: `
      1. <strong>Vocabulary Audit:</strong> Collected 1,200 interface strings across all desktop and mobile surfaces.
      2. <strong>Stakeholder Workshops:</strong> Facilitated alignment sessions between designers, researchers, brand marketers, and engineering leaders to map core voice attributes.
      3. <strong>Terminology Governance:</strong> Defined a single product glossary detailing approved nouns, verbs, and prohibited terms.
      4. <strong>Figma Content Library:</strong> Structured standard button labels and tooltips in a centralized, searchable Figma library.
    `,
    solution: `
      Created and launched the **Mira Voice Deck**, a digital guideline and library:
      <ul>
        <li>Established 4 voice pillars: Simple, Empathetic, Empowering, and Transparent.</li>
        <li>Integrated vocabulary checking scripts inside design files to flag unapproved language.</li>
        <li>Resulted in a massive reduction in copywriting reviews, as engineers and designers could confidently pull pre-approved strings from the centralized library.</li>
      </ul>
    `
  }
};

/* ==========================================================================
   ONLOAD INITIALIZATION
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  // Initialize Makeover widget
  switchMakeoverTab("onboarding");
  
  // Set up Makeover tab event listeners
  const tabs = document.querySelectorAll(".makeover-tab");
  tabs.forEach(tab => {
    tab.addEventListener("click", (e) => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      switchMakeoverTab(tab.getAttribute("data-flow"));
    });
  });

  // Set up Skills filter click listeners
  initSkillsFilter();

  // Set up Scroll Reveal animations
  initScrollReveal();

  // Set up Header Scroll effect
  initStickyHeader();

  // Set up Mobile Navigation toggle
  initMobileNav();

  // Set up Contact Form submit handler
  initContactForm();

  // Set up Keyboard handlers for modals
  initModalKeyboardControls();
});

/* ==========================================================================
   STICKY HEADER & NAV ACTIVE LINK SYNC (SCROLLSPY)
   ========================================================================== */
function initStickyHeader() {
  const header = document.querySelector(".sticky-nav");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");
  
  window.addEventListener("scroll", () => {
    // Sticky Class
    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    // Scrollspy Navigation Highlight
    let currentSection = "";
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= (sectionTop - 120)) {
        currentSection = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentSection}`) {
        link.classList.add("active");
      }
    });
  });
}

/* ==========================================================================
   MOBILE NAVIGATION MENU PANEL
   ========================================================================== */
function initMobileNav() {
  const toggle = document.getElementById("mobile-toggle");
  const menu = document.getElementById("nav-menu");
  const links = document.querySelectorAll(".nav-link");

  toggle.addEventListener("click", () => {
    const isExpanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", !isExpanded);
    menu.classList.toggle("open");
  });

  // Close menu panel when clicking links
  links.forEach(link => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      menu.classList.remove("open");
    });
  });
}

/* ==========================================================================
   INTERACTIVE MAKEOVER CONTROLLER
   ========================================================================== */
function switchMakeoverTab(flowKey) {
  const data = makeoverData[flowKey];
  if (!data) return;

  const beforeBox = document.getElementById("before-content");
  const afterBox = document.getElementById("after-content");
  const explainBox = document.getElementById("makeover-explain");

  // Fade out contents
  beforeBox.style.opacity = 0;
  afterBox.style.opacity = 0;
  explainBox.style.opacity = 0;

  setTimeout(() => {
    // Update HTML content
    beforeBox.innerHTML = data.before;
    afterBox.innerHTML = data.after;
    
    // Build explanations HTML
    let explainHTML = `<h4 class="explain-title">Why this works</h4><ul class="explain-list">`;
    data.explanations.forEach(exp => {
      explainHTML += `<li class="explain-item">${exp}</li>`;
    });
    explainHTML += `</ul>`;
    explainBox.innerHTML = explainHTML;

    // Fade back in
    beforeBox.style.transition = "opacity 0.3s ease";
    afterBox.style.transition = "opacity 0.3s ease";
    explainBox.style.transition = "opacity 0.3s ease";
    beforeBox.style.opacity = 1;
    afterBox.style.opacity = 1;
    explainBox.style.opacity = 1;
  }, 200);
}

/* ==========================================================================
   SKILLS CHIPS & MATRIX FILTER
   ========================================================================== */
let activeFilter = null;

function initSkillsFilter() {
  const chips = document.querySelectorAll(".chip");
  const projectCards = document.querySelectorAll(".project-card");
  const feedbackMsg = document.getElementById("skills-feedback");

  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      const skillName = chip.getAttribute("data-skill");

      // If active chip clicked again, clear filter
      if (activeFilter === skillName) {
        clearSkillFilter();
        return;
      }

      // Update active state on chips
      chips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      activeFilter = skillName;

      // Filter project cards
      projectCards.forEach(card => {
        const skillsString = card.getAttribute("data-skills") || "";
        const skillsArray = skillsString.split(",");
        
        if (skillsArray.includes(skillName)) {
          card.classList.remove("dimmed");
          card.classList.add("highlighted");
        } else {
          card.classList.add("dimmed");
          card.classList.remove("highlighted");
        }
      });

      // Show reset filter helper
      feedbackMsg.style.display = "flex";
    });
  });
}

function clearSkillFilter() {
  const chips = document.querySelectorAll(".chip");
  const projectCards = document.querySelectorAll(".project-card");
  const feedbackMsg = document.getElementById("skills-feedback");

  chips.forEach(c => c.classList.remove("active"));
  projectCards.forEach(card => {
    card.classList.remove("dimmed");
    card.classList.remove("highlighted");
  });

  activeFilter = null;
  feedbackMsg.style.display = "none";
}

/* ==========================================================================
   CASE STUDY OVERLAY MODAL
   ========================================================================== */
function openProjectModal(projectId) {
  const project = projectsData[projectId];
  if (!project) return;

  const modal = document.getElementById("project-modal");
  const container = document.getElementById("modal-project-content");
  
  // Format impact statistics HTML
  let impactHTML = "";
  project.impact.forEach(imp => {
    impactHTML += `
      <div class="modal-impact-item">
        <span class="modal-impact-num">${imp.num}</span>
        <span class="modal-impact-lbl">${imp.lbl}</span>
      </div>
    `;
  });

  // Format skills tags HTML
  let tagsHTML = "";
  project.tools.forEach(tool => {
    tagsHTML += `<span class="tag">${tool}</span>`;
  });

  // Populate Modal content dynamically
  container.innerHTML = `
    <div class="modal-title-area">
      <span class="modal-project-cat">${project.category}</span>
      <h3 class="modal-title-text" id="modal-title">${project.title}</h3>
      <div class="modal-project-tools-grid">
        ${tagsHTML}
      </div>
    </div>

    <div class="modal-section-block">
      <h4>Business & Experience Impact</h4>
      <div class="modal-impact-grid">
        ${impactHTML}
      </div>
    </div>

    <div class="modal-section-block">
      <h4>The Challenge</h4>
      <p>${project.problem}</p>
    </div>

    <div class="modal-section-block">
      <h4>Yuki’s Approach</h4>
      <p>${project.approach}</p>
    </div>

    <div class="modal-section-block">
      <h4>The UX Solution & Copy Redesign</h4>
      <p>${project.solution}</p>
    </div>
  `;

  // Open modal
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden"; // Prevent background scroll
}

function closeProjectModal() {
  const modal = document.getElementById("project-modal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = ""; // Re-enable background scroll
}

/* ==========================================================================
   RESUME VIEWER MODAL
   ========================================================================== */
function openResumeModal() {
  const modal = document.getElementById("resume-modal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeResumeModal() {
  const modal = document.getElementById("resume-modal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

/* ==========================================================================
   KEYBOARD & CLICK OUTSIDE CONTROLS FOR MODALS
   ========================================================================== */
function initModalKeyboardControls() {
  const modals = document.querySelectorAll(".modal-overlay");
  
  // Close modal when clicking on overlay background
  modals.forEach(modal => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeProjectModal();
        closeResumeModal();
      }
    });
  });

  // Listen for Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProjectModal();
      closeResumeModal();
    }
  });
}

/* ==========================================================================
   CONTACT FORM VALIDATION & SIMULATION
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameInput = document.getElementById("form-name");
    const emailInput = document.getElementById("form-email");
    const messageInput = document.getElementById("form-message");

    const nameErr = document.getElementById("name-error");
    const emailErr = document.getElementById("email-error");
    const messageErr = document.getElementById("message-error");

    let isValid = true;

    // Reset error states
    nameInput.classList.remove("border-error");
    emailInput.classList.remove("border-error");
    messageInput.classList.remove("border-error");
    nameErr.style.display = "none";
    emailErr.style.display = "none";
    messageErr.style.display = "none";

    // Name check
    if (nameInput.value.trim() === "") {
      nameInput.classList.add("border-error");
      nameErr.style.display = "block";
      isValid = false;
    }

    // Email check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value.trim())) {
      emailInput.classList.add("border-error");
      emailErr.style.display = "block";
      isValid = false;
    }

    // Message check
    if (messageInput.value.trim() === "") {
      messageInput.classList.add("border-error");
      messageErr.style.display = "block";
      isValid = false;
    }

    if (isValid) {
      // Simulate form submit trigger
      const submitBtn = document.getElementById("submit-btn");
      const btnSpinner = document.getElementById("btn-spinner");
      const btnText = submitBtn.querySelector("span");
      const statusPanel = document.getElementById("form-status");

      submitBtn.disabled = true;
      btnSpinner.style.display = "inline-block";
      btnText.textContent = "Sending...";

      setTimeout(() => {
        // Success panel activation
        statusPanel.classList.add("active");
        
        // Reset button states
        submitBtn.disabled = false;
        btnSpinner.style.display = "none";
        btnText.textContent = "Let’s Collaborate";
      }, 1200);
    }
  });
}

function resetContactForm() {
  const form = document.getElementById("contact-form");
  const statusPanel = document.getElementById("form-status");
  
  form.reset();
  statusPanel.classList.remove("active");
}

/* ==========================================================================
   SCROLL REVEAL (INTERSECTION OBSERVER)
   ========================================================================== */
function initScrollReveal() {
  const elements = document.querySelectorAll(".scroll-reveal");
  
  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        // Stop observing once animation triggered
        observer.unobserve(entry.target);
      }
    });
  };

  const revealObserver = new IntersectionObserver(revealCallback, {
    root: null,
    threshold: 0.15, // Trigger when 15% of element is visible
    rootMargin: "0px"
  });

  elements.forEach(el => {
    revealObserver.observe(el);
  });
}
