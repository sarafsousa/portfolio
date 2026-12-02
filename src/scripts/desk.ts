import { enableNoteDragging } from "./draggable-note";

export {};

const folio = document.querySelector<HTMLElement>(".folio")!;
const stage = folio.querySelector<HTMLElement>(".desk-stage")!;
const board = folio.querySelector<HTMLElement>(".artboard")!;
const about = folio.querySelector<HTMLElement>(".about-marker")!;
const papers = folio.querySelector<HTMLElement>(".spread")!;
const cover = folio.querySelector<HTMLElement>(".front-layer")!;
enableNoteDragging(cover.querySelector<HTMLElement>(".desktop-note")!, cover);
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
const touchDesk = matchMedia("(hover: none) and (pointer: coarse)");

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (value: number) => value * value * (3 - 2 * value);
let origin = 0;
let travel = 1;
let coverTravel = 0;
let progress = -1;
let frame = 0;
let lastLift = -1;
let lastReveal = -1;

function draw() {
  frame = 0;
  if (reduced.matches) return;
  const next = clamp((window.scrollY - origin) / travel);
  if (progress === next) return;
  progress = next;

  const aboutLocked = next < 0.78;
  const coverLocked = next > 0.35;
  if (papers.inert !== aboutLocked) papers.inert = aboutLocked;
  if (cover.inert !== coverLocked) cover.inert = coverLocked;

  if (touchDesk.matches) {
    // Two transforms and one fade keep the scroll work independent of the number of papers.
    const lift = ease(clamp(next / 0.92));
    const reveal = ease(clamp((next - 0.08) / 0.7));
    if (lift !== lastLift) {
      cover.style.transform = `translate3d(0, ${-lift * coverTravel}px, 0)`;
      lastLift = lift;
    }
    if (reveal !== lastReveal) {
      papers.style.transform = `translate3d(0, ${(1 - reveal) * 2.5}rem, 0)`;
      papers.style.opacity = String(reveal);
      lastReveal = reveal;
    }
    return;
  }

  const spread = ease(clamp((next - 0.035) / 0.965));
  board.style.setProperty("--lift", String(ease(clamp(next / 0.92))));
  board.style.setProperty("--spread", String(spread));
  board.style.setProperty("--arc", String(4 * spread * (1 - spread)));
}

function schedule() {
  if (!frame && !reduced.matches) frame = requestAnimationFrame(draw);
}

function measure() {
  document.documentElement.classList.toggle("moving-desk", !reduced.matches);
  if (reduced.matches) {
    papers.inert = cover.inert = false;
    return;
  }
  const stickyTop = parseFloat(getComputedStyle(stage).top);
  origin = folio.getBoundingClientRect().top + window.scrollY - stickyTop;
  travel = Math.max(1, about.offsetTop);
  if (touchDesk.matches) {
    coverTravel = (stage.offsetHeight + cover.offsetHeight) / 2 + 16;
    lastLift = lastReveal = -1;
  }
  progress = -1;
  draw();
}

function changeMotionMode() {
  // Clear inline animation state when the input or motion preference changes.
  for (const variable of ["--lift", "--spread", "--arc", "--pointer"]) {
    board.style.removeProperty(variable);
  }
  cover.style.removeProperty("transform");
  papers.style.removeProperty("transform");
  papers.style.removeProperty("opacity");
  measure();
}

addEventListener("scroll", schedule, { passive: true });
new ResizeObserver(measure).observe(stage);
addEventListener("pageshow", measure);
reduced.addEventListener("change", changeMotionMode);
touchDesk.addEventListener("change", changeMotionMode);

board.addEventListener("pointermove", (event) => {
  if (!finePointer.matches || reduced.matches || progress > 0.15) return;
  const rect = board.getBoundingClientRect();
  board.style.setProperty(
    "--pointer",
    String((event.clientX - rect.left) / rect.width - 0.5),
  );
});
board.addEventListener("pointerleave", () =>
  board.style.setProperty("--pointer", "0"),
);
measure();
