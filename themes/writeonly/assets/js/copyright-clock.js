document.addEventListener("DOMContentLoaded", () => {
  const clock = document.querySelector(".copyright-clock");
  if (!clock) return;

  const years = clock.querySelector(".copyright-years");
  const year = years.querySelector("span");
  const tip = clock.querySelector('[role="tooltip"]');
  const time = tip.querySelector("time");
  const caption = tip.querySelector("em");
  const usual = caption.textContent;
  const formatter = new Intl.DateTimeFormat("fr-FR", { timeStyle: "medium" });
  let timer;

  function tick() {
    const now = new Date();
    year.textContent = now.getFullYear();
    time.textContent = formatter.format(now);
    const minute = time.textContent.slice(0, 5);
    caption.textContent = minute === "00:00" ? "Minuit. Le marque-page peut attendre."
      : minute === "13:37" ? "L’heure des lecteurs 1337."
      : usual;
  }

  function show() {
    if (!tip.hidden) return;
    tick();
    tip.hidden = false;
    timer = setInterval(tick, 1000);
  }

  function hide() {
    clearInterval(timer);
    tip.hidden = true;
  }

  year.textContent = new Date().getFullYear();
  years.tabIndex = 0;
  years.setAttribute("aria-describedby", tip.id);
  years.addEventListener("focus", show);
  years.addEventListener("blur", hide);
  clock.addEventListener("mouseenter", show);
  clock.addEventListener("mouseleave", hide);
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") hide();
  });
});
