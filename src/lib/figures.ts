// Project diagrams, rendered at build time.
const { sin, cos, PI, hypot } = Math;
const r1 = (n: number) => +n.toFixed(1);
const svg = (label: string, top: number, height: number, body: string) => `<svg viewBox="0 ${top} 400 ${height}" role="img" aria-label="${label}">${body}</svg>`;

function beams() {
  // Array factor of eight half-wavelength-spaced sensors, plotted against direction.
  const beam = (steer: number) => Array.from({ length: 129 }, (_, s) => {
    const x = -1 + s / 64, k = PI * (x - steer);
    let re = 0, im = 0;
    for (let i = 0; i < 8; i++) { re += cos(k * i); im += sin(k * i); }
    return `${s ? "L" : "M"}${r1(200 + 199 * x)} ${r1(210 - (150 * hypot(re, im)) / 8)}`;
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

// From the xpu README, with the last call wrapped to fit a phone.
const code = `<pre><code>constexpr auto N{10'000uz};

xpu::buffer&lt;float&gt; values{N};
xpu::fill_n(
  values.data(), values.count(), 1.0f
);</code></pre>`;

/**
 * Pair correlation g(r) measured from the Variational-Monte-Carlo engine (main, cd3558e, CPU build).
 * Its config.cfg with Measure_Sweeps = 1000: 485 electrons, box length 190, optimized Jastrow b.
 * Positions were read once per sweep in each of 8 runs. Bins are 190/120 wide, starting at zero.
 */
const PAIR_CORRELATION = [
  0.004, 0.024, 0.060, 0.122, 0.205, 0.300, 0.408, 0.511, 0.611, 0.705, 0.788, 0.859, 0.913, 0.951, 0.978, 0.994, 1.002, 1.003, 1.003, 1.000, 0.995, 0.994, 0.994, 0.995, 0.996, 0.997, 1.000, 1.001, 1.001, 1.002, 1.003, 1.003,
];

function electrons() {
  // Two electrons with the same spin are never found at the same point, so the curve starts at zero.
  const last = PAIR_CORRELATION.length - 0.5;
  const points = [[1, 210], ...PAIR_CORRELATION.map((g, k) => [1 + ((k + 0.5) / last) * 398, 210 - 150 * g])];
  // A Catmull–Rom spline, which passes through every measured point.
  const curve = points.slice(1).map((end, i) => {
    const start = points[i], before = points[i - 1] ?? start, after = points[i + 2] ?? end;
    const handles = [0, 1].map(d => [start[d] + (end[d] - before[d]) / 6, end[d] - (after[d] - start[d]) / 6]);
    return `C${[handles[0][0], handles[1][0], handles[0][1], handles[1][1], ...end].map(r1).join(" ")}`;
  }).join("");
  return svg("Likelihood of finding two electrons at each distance, rising from zero to a constant", 56, 158,
    `<path class="o" d="M1 210h398"/><path stroke-dasharray="3 5.06" d="M1 60h398"/><path class="r" d="M1 210${curve}"/>`);
}

/** Keyed by project slug: [markup, caption]. */
export const figures: Record<string, [string, string]> = {
  bats: [beams(), "Signal strength by direction. Eight sensors form three beams at once."],
  maverick: [graphs(), "Both graphs have 24 nodes and 48 edges. On the right, two nodes carry most of the work."],
  xpu: [code, "Allocating an array and filling it with ones. The same code compiles for the CPU or the GPU."],
  "variational-monte-carlo": [electrons(), "Output from our simulation of 485 electrons: how likely two are to be found at each distance, from close together to far apart. The dashed line shows electrons that ignore each other."],
};
