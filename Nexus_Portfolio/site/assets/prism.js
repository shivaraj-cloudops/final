(() => {
  const back = document.querySelector("#rise"),
    time = document.querySelector(".ist");
  if (back) {
    const sync = () => (back.hidden = scrollY < 640);
    addEventListener("scroll", sync, { passive: true });
    sync();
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
