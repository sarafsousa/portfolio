const folio = document.querySelector<HTMLElement>('.folio')!;
const stage = folio.querySelector<HTMLElement>('.desk-stage')!;
const board = folio.querySelector<HTMLElement>('.artboard')!;
const about = folio.querySelector<HTMLElement>('.about-marker')!;
const papers = folio.querySelector<HTMLElement>('.spread')!;
const cover = folio.querySelector<HTMLElement>('.front-layer')!;
const cue = folio.querySelector<HTMLElement>('.unpack-cue')!;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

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

  // The folder clears first. The loose papers swing out, then settle onto the desk.
  const spread = ease(clamp((next - .035) / .965));
  board.style.setProperty('--lift', String(ease(clamp(next / .92))));
  board.style.setProperty('--spread', String(spread));
  board.style.setProperty('--arc', String(4 * spread * (1 - spread)));
  board.style.setProperty('--ink-in', String(ease(clamp((next - .53) / .44))));
  cue.style.opacity = String(1 - clamp(next / .14));
  cue.inert = next > .14;
  papers.inert = next < .78;
  cover.inert = next > .94;
}

function schedule() {
  if (!frame && !reduced.matches) frame = requestAnimationFrame(draw);
}

function measure() {
  document.documentElement.classList.toggle('moving-desk', !reduced.matches);
  if (reduced.matches) {
    papers.inert = cover.inert = cue.inert = false;
    return;
  }
  const stickyTop = parseFloat(getComputedStyle(stage).top);
  origin = folio.getBoundingClientRect().top + window.scrollY - stickyTop;
  travel = Math.max(1, about.offsetTop);
  progress = -1;
  draw();
}

addEventListener('scroll', schedule, { passive: true });
new ResizeObserver(measure).observe(stage);
addEventListener('resize', measure);
addEventListener('pageshow', measure);
reduced.addEventListener('change', measure);

board.addEventListener('pointermove', event => {
  if (!finePointer.matches || reduced.matches || progress > .15) return;
  const rect = board.getBoundingClientRect();
  board.style.setProperty('--pointer', String((event.clientX - rect.left) / rect.width - .5));
});
board.addEventListener('pointerleave', () => board.style.setProperty('--pointer', '0'));
measure();
