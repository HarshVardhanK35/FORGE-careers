import type { StudyEstimate } from "./types";

export function formatEstimateRange(min: number, max: number): string {
  if (max < 120) return min === max ? `${min} min` : `${min}–${max} min`;
  // Ranges are approximate: round outwards to half-hours rather than suggest minute-level accuracy.
  const low = Math.floor(min / 30) / 2;
  const high = Math.ceil(max / 30) / 2;
  return low === high ? `${low} h` : `${low}–${high} h`;
}

export function estimateTotal(estimate: StudyEstimate): string {
  return formatEstimateRange(estimate.learningMin + estimate.practiceMin, estimate.learningMax + estimate.practiceMax);
}

export function estimateDetails(estimate: StudyEstimate): string {
  return `Learning ${formatEstimateRange(estimate.learningMin, estimate.learningMax)}; practice ${formatEstimateRange(estimate.practiceMin, estimate.practiceMax)}. First pass only; tests, revision and breaks are extra.`;
}
