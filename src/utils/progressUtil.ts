/**
 * Convert completed and total step counts into a whole-number percentage.
 */
export function progressPercent(done: number, total: number): number {
  return Math.round((done / total) * 100)
}
