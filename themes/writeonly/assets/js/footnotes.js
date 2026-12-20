document.addEventListener("DOMContentLoaded", () => {
  const content = document.querySelector(".markdown-content");
  const list = content?.querySelector(".footnotes > ol");
  if (!list || !("ResizeObserver" in window)) return;

  const notes = Array.from(list.children, note => ({
    note,
    ref: content.querySelector(`a.footnote-ref[href="#${CSS.escape(note.id)}"]`)
  }));
  if (notes.some(({ ref }) => !ref)) return;

  const wide = window.matchMedia("screen and (min-width: 75rem)");

  function layout() {
    content.classList.toggle("margin-notes", wide.matches);
    if (!wide.matches) return;

    const box = content.getBoundingClientRect();
    const bottom = { left: 0, right: 0 };
    const positions = notes.map(({ note, ref }) => {
      const mark = ref.getBoundingClientRect();
      const top = mark.top - box.top;
      // Prefer the nearer margin unless the other one has more room above.
      const near = mark.left < box.left + box.width / 2 ? "left" : "right";
      const far = near === "left" ? "right" : "left";
      const side = bottom[near] > top && bottom[far] < bottom[near] ? far : near;
      const y = Math.max(top, bottom[side]);
      bottom[side] = y + note.offsetHeight + 20;
      return { note, side, y };
    });

    // Reserve room before the footer when the final notes outlast the text.
    const end = list.getBoundingClientRect().top - box.top;
    const overhang = Math.max(0, Math.max(bottom.left, bottom.right) - end);
    content.style.setProperty("--notes-overhang", overhang + "px");
    for (const { note, side, y } of positions) {
      note.classList.toggle("note-left", side === "left");
      note.style.setProperty("--note-top", y + "px");
    }
  }

  const observer = new ResizeObserver(layout);
  observer.observe(content);
  for (const { note } of notes) observer.observe(note);
  wide.addEventListener("change", layout);
  layout();
});
