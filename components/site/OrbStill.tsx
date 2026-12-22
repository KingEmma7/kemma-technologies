export const center = 320;
const radius = 206;
const steps = 16;
const noise = (i: number) => (Math.sin(i * 43.318 + 127.43) + 1) / 2;

// Latitude rings with circumference-proportional counts give 328 evenly spaced dots.
const points = Array.from({ length: steps + 1 }, (_, row) => {
  const latitude = Math.PI * (row / steps - 0.5);
  const ring = Math.cos(latitude);
  const count = Math.max(1, Math.round(steps * 2 * ring));
  return Array.from({ length: count }, (_, col) => {
    const id = row * 32 + col;
    return {
      ring, height: Math.sin(latitude), angle: (col + row * 0.28) * 2 * Math.PI / count,
      reach: 0.08 + noise(id) * 0.33, drift: noise(id + 76) - 0.5,
      color: id % 7 === 0 ? 1 + (id % 4) : 0,
    };
  });
}).flat();

export function project(turn: number, tilt: number, expansion: number) {
  const sin = Math.sin(tilt);
  const cos = Math.cos(tilt);
  const roll = -0.32;
  return points.map(({ ring, height, angle, reach, drift, color }) => {
    const longitude = angle + turn + drift * expansion * 0.45;
    const x = Math.sin(longitude) * ring;
    const y = height * cos - Math.cos(longitude) * ring * sin;
    const z = height * sin + Math.cos(longitude) * ring * cos;
    const scale = radius * (1 + reach * expansion) / (1 - z * 0.18);
    return {
      x: center + (x * Math.cos(roll) - y * Math.sin(roll)) * scale,
      y: center + (y * Math.cos(roll) + x * Math.sin(roll)) * scale,
      depth: Math.round((z + 1) * 8),
      color,
    };
  }).sort((a, b) => a.depth - b.depth);
}

// Use the same projection before hydration and when canvas is unavailable.
const still = project(0.5, 0.22, 0);
const fallback = Array.from({ length: 9 }, (_, band) =>
  still.filter(({ depth }) => Math.round(depth / 2) === band)
    .map(({ x, y }) => `M${x.toFixed(1)} ${y.toFixed(1)}h.01`).join(""),
);

export function OrbStill({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 640 640" aria-hidden="true">
      {fallback.map((d, band) => (
        <path key={band} d={d} stroke={band < 6 ? "#b6ccff" : "white"} strokeLinecap="round"
          strokeWidth={2 + 8 * (band / 8) ** 2} strokeOpacity={0.11 + 0.89 * (band / 8) ** 1.7} />
      ))}
    </svg>
  );
}
