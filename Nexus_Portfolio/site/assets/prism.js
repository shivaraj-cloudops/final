(() => {
  const back = document.querySelector("#rise"),
    time = document.querySelector(".ist");
  const root = document.documentElement;
  const mobile = matchMedia("(max-width: 780px)");
  let idleTimer = 0, scrollQueued = false;

  // Reserve the mobile footer button in the layout, and toggle only on desktop.
  const syncBack = () => {
    if (!back) return;
    const hidden = !mobile.matches && scrollY < 640;
    if (back.hidden !== hidden) back.hidden = hidden;
  };
  const onScroll = () => {
    if (!root.classList.contains("perf-scrolling")) {
      root.classList.add("perf-scrolling");
    }
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => root.classList.remove("perf-scrolling"), 160);
    if (!scrollQueued) {
      scrollQueued = true;
      requestAnimationFrame(() => {
        scrollQueued = false;
        syncBack();
      });
    }
  };
  addEventListener("scroll", onScroll, { passive: true });
  mobile.addEventListener?.("change", syncBack);
  syncBack();

  // Offscreen decorative SVGs and logo ribbons do not need continuous painting.
  if ("IntersectionObserver" in window) {
    const groups = new Set();
    document.querySelectorAll(".packet,.slab,.pulse,.arch-pulse,.cloud-flow").forEach((el) => {
      const svg = el.closest("svg");
      if (svg) groups.add(svg);
    });
    document.querySelectorAll(".im-marquee").forEach((el) => groups.add(el));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("perf-offscreen", !entry.isIntersecting);
      });
    });
    groups.forEach((group) => observer.observe(group));
  }

  if (back) {
    back.addEventListener("click", (e) => {
      e.preventDefault();
      scrollTo(0, 0);
      document.querySelector(".signature")?.focus({ preventScroll: true });
    });
  }
  if (time) {
    const fmt = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
    const update = () => {
      let now = new Date();
      time.dateTime = now.toISOString();
      time.textContent = "Mumbai · " + fmt.format(now) + " IST";
    };
    update();
    setInterval(update, 15000);
  }
})();
