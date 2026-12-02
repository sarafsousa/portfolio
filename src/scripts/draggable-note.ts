export function enableNoteDragging(note: HTMLElement, cover: HTMLElement) {
  const bar = note.querySelector<HTMLElement>(".note-bar")!;
  const viewport = document.documentElement;
  const edge = 8;
  let left = 0;
  let top = 0;
  let drag: { id: number; x: number; y: number; left: number; top: number } | null = null;

  bar.dataset.dragHandle = "";
  bar.tabIndex = 0;
  bar.setAttribute("role", "group");
  bar.setAttribute("aria-label", "Move about me.txt");
  bar.setAttribute("aria-description", "Use the arrow keys to move the window. Press Escape to return it to the desk.");

  function move(x: number, y: number) {
    left = Math.max(edge, Math.min(x, viewport.clientWidth - note.offsetWidth - edge));
    top = Math.max(edge, Math.min(y, viewport.clientHeight - note.offsetHeight - edge));
    note.style.left = `${left}px`;
    note.style.top = `${top}px`;
  }

  function anchorToPage() {
    if (drag || !note.hasAttribute("data-floating") || note.hasAttribute("data-page-anchored")) return;
    const rect = note.getBoundingClientRect();
    note.dataset.pageAnchored = "";
    note.style.left = `${rect.left + window.scrollX}px`;
    note.style.top = `${rect.top + window.scrollY}px`;
  }

  function pinToViewport() {
    if (!note.hasAttribute("data-page-anchored")) return;
    const rect = note.getBoundingClientRect();
    delete note.dataset.pageAnchored;
    move(rect.left, rect.top);
  }

  function unfocusNote() {
    const active = document.activeElement;
    if (active instanceof HTMLElement && note.contains(active)) active.blur();
    anchorToPage();
  }

  function float() {
    if (note.hasAttribute("data-floating")) return;
    const rect = note.getBoundingClientRect();
    const refocus = document.activeElement === bar;
    note.style.setProperty("--note-unit", `${cover.clientWidth / 100}px`);
    note.style.setProperty("--floating-note-width", `${note.offsetWidth}px`);
    note.dataset.floating = "";
    document.body.append(note);
    move(rect.left, rect.top);
    if (refocus) bar.focus({ preventScroll: true });
  }

  function endDrag() {
    if (!drag) return;
    const { id } = drag;
    drag = null;
    delete note.dataset.dragging;
    if (viewport.hasPointerCapture(id)) viewport.releasePointerCapture(id);
    if (!note.contains(document.activeElement)) anchorToPage();
  }

  note.addEventListener("pointerdown", pinToViewport, { capture: true });
  note.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse" && !drag) unfocusNote();
  });
  note.addEventListener("focusin", pinToViewport);
  note.addEventListener("focusout", (event) => {
    if (!note.contains(event.relatedTarget as Node | null)) anchorToPage();
  });
  document.addEventListener("pointerdown", (event) => {
    if (!note.contains(event.target as Node)) anchorToPage();
  }, { capture: true });

  bar.addEventListener("pointerdown", (event) => {
    if (
      drag || !event.isPrimary || event.button !== 0 ||
      (event.target as Element).closest(".note-controls")
    ) return;

    const rect = note.getBoundingClientRect();
    drag = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      left: rect.left,
      top: rect.top,
    };
    // Capture on an element that stays in place when the note leaves the desk.
    viewport.setPointerCapture(event.pointerId);
  });

  viewport.addEventListener("pointermove", (event) => {
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!note.hasAttribute("data-dragging") && Math.hypot(dx, dy) < 4) return;

    float();
    note.dataset.dragging = "";
    move(drag.left + dx, drag.top + dy);
  });

  for (const type of ["pointerup", "pointercancel", "lostpointercapture"] as const) {
    viewport.addEventListener(type, (event) => {
      if (event.target !== viewport || event.pointerId !== drag?.id) return;
      endDrag();
      const target = document.elementFromPoint(event.clientX, event.clientY);
      if (event.pointerType === "touch" || type === "pointercancel" || !note.contains(target)) {
        unfocusNote();
      }
    });
  }
  window.addEventListener("blur", () => {
    endDrag();
    anchorToPage();
  });
  window.addEventListener("resize", () => {
    if (note.hasAttribute("data-page-anchored")) {
      const rect = note.getBoundingClientRect();
      const x = Math.max(edge, Math.min(rect.left, viewport.clientWidth - note.offsetWidth - edge));
      note.style.left = `${x + window.scrollX}px`;
    } else if (note.hasAttribute("data-floating")) {
      move(left, top);
    }
  });

  const directions = new Map([
    ["ArrowLeft", [-1, 0]],
    ["ArrowRight", [1, 0]],
    ["ArrowUp", [0, -1]],
    ["ArrowDown", [0, 1]],
  ]);
  bar.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && note.hasAttribute("data-floating")) {
      event.preventDefault();
      endDrag();
      delete note.dataset.floating;
      delete note.dataset.pageAnchored;
      note.style.removeProperty("left");
      note.style.removeProperty("top");
      note.style.removeProperty("--note-unit");
      note.style.removeProperty("--floating-note-width");
      cover.append(note);
      if (!cover.inert) bar.focus({ preventScroll: true });
      return;
    }

    const direction = directions.get(event.key);
    if (!direction) return;
    event.preventDefault();
    float();
    const [dx, dy] = direction;
    move(left + dx * 16, top + dy * 16);
  });
}
