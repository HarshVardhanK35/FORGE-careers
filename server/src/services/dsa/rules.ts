// The rules of the DSA tracker, as plain functions (no database, so they are easy to test).
// He solves a problem on the free site and ticks it here: only two states exist, not solved and solved.

// the list of solved problem ids with one problem ticked or unticked (a new list; the old one is not changed)
export function setSolved(solved: string[], problemId: string, isSolved: boolean): string[] {
  const without = solved.filter((id) => id !== problemId);
  return isSolved ? [...without, problemId] : without;
}

// how many of the known problems are solved (an id that is not in the list is not counted)
export function countSolved(solved: string[], allIds: string[]): number {
  return allIds.filter((id) => solved.includes(id)).length;
}
