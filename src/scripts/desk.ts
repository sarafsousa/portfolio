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
const nativeScrollAnimation =
  CSS.supports("animation-timeline: scroll(root block)") &&
  CSS.supports("animation-range: 0px 1px");

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (value: number) => value * value * (3 - 2 * value);
let origin = 0;
let travel = 1;
let progress = -1;
let frame = 0;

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
    if (nativeScrollAnimation) return;
    // Older touch browsers move the same layers with direct style updates.
    const lift = ease(clamp(next / 0.92));
    const reveal = ease(clamp((next - 0.08) / 0.7));
    cover.style.transform = `translateY(calc(-${lift * 100}% - ${lift * 18}svh))`;
    papers.style.transform = `translateY(${(1 - reveal) * 2.5}rem)`;
    papers.style.opacity = String(reveal);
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
