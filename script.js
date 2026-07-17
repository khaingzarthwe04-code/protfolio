document.addEventListener("DOMContentLoaded", () => {
  /* ---------------- Icons ---------------- */
  if (window.lucide) lucide.createIcons();

  /* ---------------- Theme toggle ---------------- */
  const html = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");

  themeToggle.addEventListener("click", () => {
    const isDark = html.getAttribute("data-theme") === "dark";
    html.setAttribute("data-theme", isDark ? "light" : "dark");
  });

  /* ---------------- Mobile menu ---------------- */
  const menuToggle = document.getElementById("menu-toggle");
  menuToggle.addEventListener("click", () => {
    document.body.classList.toggle("menu-open");
  });

  /* ---------------- Smooth scroll nav ---------------- */
  const scrollTo = (id) => {
    document.body.classList.remove("menu-open");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  document.querySelectorAll("[data-target]").forEach((btn) => {
    btn.addEventListener("click", () => scrollTo(btn.dataset.target));
  });

  document.getElementById("logo-btn").addEventListener("click", () => scrollTo("hero"));

  /* ---------------- Reveal on scroll ---------------- */
  const revealEls = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add("visible"), i * 60);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => observer.observe(el));

  /* ---------------- Typewriter code snippet ---------------- */
  const CODE_SNIPPET = `public class Developer {

    String name = "Khaing Zar Thwe";
    String role = "Junior Software Developer";
    boolean readyToLearn = true;

    public void contribute() {
        System.out.println(
            "Building reliable software."
        );
    }
}`;

  const codeEl = document.getElementById("typed-code");

  function renderCode(text) {
    const lines = text.split("\n");
    codeEl.innerHTML = lines
      .map((line, idx) => {
        const highlighted = (line || "&nbsp;")
          .replace(
            /(public|class|void|String|boolean|System\.out\.println|true)/g,
            '<span class="ide-kw">$1</span>'
          )
          .replace(/"([^"]*)"/g, '<span class="ide-str">"$1"</span>');
        return `<div class="code-line"><span class="code-line-num">${idx + 1}</span><span>${highlighted}</span></div>`;
      })
      .join("");
  }

  function typewrite(text, speed = 14, startDelay = 500) {
    let i = 0;
    setTimeout(() => {
      codeEl.classList.add("cursor-blink");
      const interval = setInterval(() => {
        i += 1;
        renderCode(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(interval);
          codeEl.classList.remove("cursor-blink");
        }
      }, speed);
    }, startDelay);
  }

  typewrite(CODE_SNIPPET);

  /* ---------------- Contact form ---------------- */
  const form = document.getElementById("contact-form");
  const sentMsg = document.getElementById("contact-form-sent");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    form.classList.add("hidden");
    sentMsg.classList.remove("hidden");
  });
});
