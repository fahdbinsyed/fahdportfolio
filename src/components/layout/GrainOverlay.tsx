/** Film-grain overlay (SVG feTurbulence). 4% on dark, 2.5% on light via --grain-opacity. */
export function GrainOverlay() {
  return <div className="grain" aria-hidden data-print-hide />
}
