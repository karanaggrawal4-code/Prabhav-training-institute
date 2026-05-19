const body = document.body;
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".main-nav a");
const toast = document.querySelector(".toast");

const modules = {
  foundation: {
    label: "Module 1",
    title: "Business Analytics foundation",
    points: [
      "Analytics career roadmap and job role understanding",
      "Business problem framing and KPI thinking",
      "Data types, data quality, and reporting basics",
      "Case study: turning business questions into insights"
    ]
  },
  excel: {
    label: "Module 2",
    title: "Excel and SQL for analysis",
    points: [
      "Excel formulas, cleaning, pivot tables, and charts",
      "Lookup logic, conditional summaries, and dashboard basics",
      "SQL queries, filters, joins, grouping, and subqueries",
      "Business reporting practice with structured datasets"
    ]
  },
  bi: {
    label: "Module 3",
    title: "Power BI and Tableau dashboards",
    points: [
      "Data importing, transformation, and dashboard planning",
      "Power BI reports, DAX basics, slicers, and KPIs",
      "Tableau worksheets, stories, filters, and visual analytics",
      "Dashboard design for sales, marketing, and finance cases"
    ]
  },
  python: {
    label: "Module 4",
    title: "Python, statistics, and insight building",
    points: [
      "Python basics for analytics with practical notebooks",
      "Pandas for cleaning, grouping, and exploratory analysis",
      "Statistics concepts used in business decision-making",
      "Data storytelling with charts, summaries, and recommendations"
    ]
  },
  career: {
    label: "Module 5",
    title: "Projects, certification, and career preparation",
    points: [
      "End-to-end analytics projects for portfolio building",
      "Certification guidance and practice roadmap",
      "Resume, LinkedIn, and interview preparation",
      "Mock interview support with project explanation practice"
    ]
  }
};

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 3200);
}

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    const isOpen = body.classList.toggle("nav-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    body.classList.remove("nav-open");
    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
});

document.querySelectorAll("[data-module]").forEach((button) => {
  button.addEventListener("click", () => {
    const moduleKey = button.dataset.module;
    const data = modules[moduleKey];
    const panel = document.querySelector("#module-panel");

    document.querySelectorAll("[data-module]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    panel.innerHTML = `
      <span>${data.label}</span>
      <h3>${data.title}</h3>
      <ul>${data.points.map((point) => `<li>${point}</li>`).join("")}</ul>
    `;
  });
});

document.querySelectorAll("[data-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = form.querySelector(".form-status");
    const name = new FormData(form).get("name") || "there";
    const message = `Thanks ${name}. Your enquiry has been received. The team will contact you soon.`;

    if (status) {
      status.textContent = message;
    }

    showToast("Demo enquiry submitted successfully.");
    form.reset();
  });
});

document.querySelectorAll("[data-download-curriculum]").forEach((button) => {
  button.addEventListener("click", () => {
    const curriculum = [
      "Prabhav Singh Business Analytics Training Institute",
      "Founder/Trainer: Prabhav Singh",
      "",
      "Business Analytics Course Curriculum",
      "1. Business Analytics foundation and KPI thinking",
      "2. Excel for reporting, dashboards, and analysis",
      "3. SQL for data extraction and business queries",
      "4. Power BI and Tableau dashboard development",
      "5. Python and Statistics for analytics",
      "6. Real-world projects, certification guidance, and placement assistance",
      "",
      "Main CTA: Book Free Demo Class"
    ].join("\n");

    const blob = new Blob([curriculum], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "prabhav-singh-business-analytics-curriculum.txt";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    showToast("Curriculum download started.");
  });
});

const counters = document.querySelectorAll("[data-count]");
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;

    const element = entry.target;
    const target = Number(element.dataset.count);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 36));

    const update = () => {
      current += step;
      if (current >= target) {
        element.textContent = target;
        counterObserver.unobserve(element);
        return;
      }
      element.textContent = current;
      requestAnimationFrame(update);
    };

    update();
  });
}, { threshold: 0.6 });

counters.forEach((counter) => counterObserver.observe(counter));

document.querySelectorAll("details").forEach((detail) => {
  detail.addEventListener("toggle", () => {
    if (!detail.open) return;
    document.querySelectorAll("details").forEach((item) => {
      if (item !== detail) item.open = false;
    });
  });
});

const year = document.querySelector("#year");
if (year) {
  year.textContent = new Date().getFullYear();
}
