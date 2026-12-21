/*
 * The hero's arcade as geometry: a nave of round arches with open pillars on the
 * left, shutters on the right, and sunlight falling across the floor.
 * Shared by the animated scene and its static fallback.
 */
export const arcade = {
  halfWidth: 2,
  springing: 3,
  rib: 0.34,
  bay: 3.4,
  bays: 11,
  eye: { x: -0.35, y: 1.75 },
  /** Focal length as a share of the viewport height. */
  focal: 0.86,
} as const;

export const arcadeLength = arcade.bay * arcade.bays;

/** Values per point: x, y, z, brightness, seed. */
export const pointStride = 5;

const random = (min: number, max: number) => min + Math.random() * (max - min);
const pick = (values: readonly number[]) => values[Math.floor(Math.random() * values.length)];

/** A survey of the arcade. Points come in random order, so any prefix is an even sample. */
export function surveyArcade(count: number) {
  const { halfWidth: R, springing: H, rib, bay, bays } = arcade;
  const points = new Float32Array(count * pointStride);

  for (let i = 0; i < count; i += 1) {
    const kind = Math.random();
    const start = Math.floor(Math.random() * bays) * bay;
    let x = 0;
    let y = 0;
    let z = 0;
    let light = 0;

    if (kind < 0.36) {
      // Ribs and pillars: crisp edges, softer faces.
      const edge = Math.random() < 0.72;
      const radius = R + (edge ? pick([0, rib]) : random(0, rib));
      const along = Math.random() * (2 * H + Math.PI * R);
      z = start + (edge ? pick([0, 0.5]) : random(0, 0.5));
      light = edge ? 1 : 0.42;
      if (along < H) {
        x = -radius;
        y = along;
      } else if (along < 2 * H) {
        x = radius;
        y = along - H;
        light *= 0.7;
      } else {
        const angle = (along - 2 * H) / R;
        x = -radius * Math.cos(angle);
        y = H + radius * Math.sin(angle);
      }
    } else if (kind < 0.56) {
      // Vault between the ribs.
      const angle = random(0, Math.PI);
      x = -(R + rib) * Math.cos(angle);
      y = H + (R + rib) * Math.sin(angle);
      z = start + random(0.5, bay);
      light = 0.2 + 0.16 * Math.sin(angle);
    } else if (kind < 0.76) {
      // Shutters: panel lines on a dark wall.
      const line = Math.random();
      x = R + rib;
      y = line < 0.45 ? pick([0.25, 0.95, 2.45, 2.95]) : random(0.25, 2.95);
      z = start + (line >= 0.45 && line < 0.8 ? pick([0.75, 1.9, 2, 3.15]) : random(0.75, 3.15));
      light = line < 0.8 ? 0.55 : 0.18;
    } else {
      // Floor, brighter where the sun comes through the left arches.
      x = random(-R, R);
      z = start + random(0, bay);
      const shaft = ((((z - (x + R) * 0.55) % bay) + bay) % bay) / bay;
      light = shaft > 0.3 && shaft < 0.72 ? 0.92 : 0.14;
    }

    points.set([x, y, z, light, Math.random()], i * pointStride);
  }
  return points;
}
