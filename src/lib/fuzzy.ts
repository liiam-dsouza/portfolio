/** Levenshtein edit distance. */
export function distance(a: string, b: string): number {
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    const cur = [i]
    for (let j = 1; j <= b.length; j++)
      cur[j] = Math.min(prev[j]! + 1, cur[j - 1]! + 1, prev[j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1))
    prev = cur
  }
  return prev[b.length]!
}

/** Closest known paths to `path`, best first. Matches on the first segment, so /projetcs/foo → /projects. */
export function suggest(path: string, known: readonly string[], max = 3): string[] {
  const seg = '/' + (path.toLowerCase().split('/').filter(Boolean)[0] ?? '')
  return known
    .filter((k) => k !== '/')
    .map((k) => ({ k, d: k.startsWith(seg) && seg.length > 2 ? 0 : distance(seg, k) }))
    .filter(({ k, d }) => d <= Math.max(2, Math.floor(k.length / 3)))
    .sort((a, b) => a.d - b.d)
    .slice(0, max)
    .map(({ k }) => k)
}
