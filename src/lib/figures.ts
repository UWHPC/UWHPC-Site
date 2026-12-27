// Project diagrams, computed from the maths they describe and rendered at build time.
const { sin, cos, PI, hypot, abs, exp } = Math;
const r1 = (n: number) => +n.toFixed(1);
const svg = (label: string, top: number, height: number, body: string) => `<svg viewBox="0 ${top} 400 ${height}" role="img" aria-label="${label}">${body}</svg>`;

function beams() {
  // Array factor of eight half-wavelength-spaced sensors, plotted against direction.
  const beam = (steer: number) => Array.from({ length: 129 }, (_, s) => {
    const x = -1 + s / 64, k = PI * (x - steer);
    let re = 0, im = 0;
    for (let i = 0; i < 8; i++) { re += cos(k * i); im += sin(k * i); }
    return `${s ? "L" : "M"}${Math.round(200 + 199 * x)} ${Math.round(210 - (150 * hypot(re, im)) / 8)}`;
  }).join("");
  return svg("Signal strength by direction for three beams formed from eight sensors", 56, 158, `<path class="o" d="M1 210h398"/><path d="${beam(-0.5)}${beam(0.5)}"/><path class="r" d="${beam(0)}"/>`);
}

function graphs() {
  const V = 24;
  const ring = (cx: number, edges: number[][]) => {
    const at = (i: number) => { const a = (i / V) * 2 * PI - PI / 2; return `${r1(cx + 82 * cos(a))} ${r1(130 + 82 * sin(a))}`; };
    return [edges.map(([a, b]) => `M${at(a)}L${at(b)}`).join(""), Array.from({ length: V }, (_, i) => `M${at(i)}h.01`).join("")];
  };
  const even = Array.from({ length: V }, (_, i) => [[i, (i + 3) % V], [i, (i + 7) % V]]).flat();
  const hubs = [0, 12];
  const skew = [...hubs.flatMap(h => Array.from({ length: V }, (_, j) => j).filter(j => !hubs.includes(j)).map(j => [h, j])), [0, 12], [3, 4], [8, 9], [17, 18]];
  const [a, ad] = ring(100, even), [b, bd] = ring(300, skew);
  return svg("Two graphs with 24 nodes and 48 edges. One is evenly connected, the other runs through two hubs", 44, 172, `<path d="${a}${b}"/><path class="d" d="${ad}${bd}"/><path class="d r" d="M300 48h.01M300 212h.01"/>`);
}

function layout() {
  // Ten values per array: padded to 16 on the CPU, tightly packed on the GPU.
  const cells = (y: number, stride: number) => Array.from({ length: stride * 3 }, (_, n) => {
    const a = Math.floor(n / stride), i = n % stride;
    return `<rect x="${1 + (n % 16) * 25}" y="${y + Math.floor(n / 16) * 25}" width="19" height="19"${i >= 10 ? ' class="o"' : a === 1 ? ' class="f"' : ""}/>`;
  }).join("");
  return svg("Three arrays in memory: padded on the CPU, tightly packed on the GPU", 30, 198,
    `<text x="0" y="42">CPU</text>${cells(54, 16)}<text x="0" y="170">GPU</text>${cells(182, 10)}`);
}

function electrons() {
  // Metropolis samples of a 2D cell under a Padé–Jastrow factor.
  let seed = 11;
  const rnd = () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647; };
  const N = 90, w = 1.54, u = (r: number) => (90 * r) / (1 + 22 * r);
  const p = Array.from({ length: N }, () => [rnd() * w, rnd()]);
  const d = (a: number[], b: number[]) => { let x = abs(a[0] - b[0]), y = abs(a[1] - b[1]); if (x > w / 2) x = w - x; if (y > 0.5) y = 1 - y; return hypot(x, y); };
  for (let s = 0; s < N * 400; s++) {
    const i = Math.floor(rnd() * N), q = [(p[i][0] + (rnd() - 0.5) * 0.14 + w) % w, (p[i][1] + (rnd() - 0.5) * 0.14 + 1) % 1];
    let dl = 0;
    for (let j = 0; j < N; j++) if (j !== i) dl += u(d(q, p[j])) - u(d(p[i], p[j]));
    if (rnd() < exp(2 * dl)) p[i] = q;
  }
  const c = p.reduce((a, b) => (hypot(b[0] - w / 2, b[1] - 0.5) < hypot(a[0] - w / 2, a[1] - 0.5) ? b : a));
  const xy = (q: number[]) => [Math.round(8 + (q[0] / w) * 384), Math.round(6 + q[1] * 248)];
  const [cx, cy] = xy(c);
  return svg("Sampled electron positions, spread apart by their repulsion", 0, 260, `<path class="d" d="${p.filter(q => q !== c).map(q => `M${xy(q).join(" ")}h.01`).join("")}"/><path class="d r" d="M${cx} ${cy}h.01"/><circle class="r" cx="${cx}" cy="${cy}" r="14"/>`);
}

/** Keyed by project slug: [svg, caption]. */
export const figures: Record<string, [string, string]> = {
  bats: [beams(), "Signal strength by direction. Eight sensors form three beams at once."],
  maverick: [graphs(), "Both graphs have 24 nodes and 48 edges. On the right, two nodes carry most of the work."],
  xpu: [layout(), "The same three arrays in memory. On the CPU, each one is padded so vector instructions line up."],
  "variational-monte-carlo": [electrons(), "One sampled configuration. Repulsion keeps electrons apart."],
};
