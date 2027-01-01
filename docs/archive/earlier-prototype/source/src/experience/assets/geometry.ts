import { BufferGeometry, Float32BufferAttribute, Vector3 } from 'three';

export function randomGenerator(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

export function pleatedDumpling({ radius = .43, height = .57, pleats = 15, compact = false } = {}) {
  const segments = compact ? 64 : 100;
  const rings = compact ? 22 : 34;
  const indices: number[] = [];
  const vertices: number[] = [];
  const colors: number[] = [];
  const tmp = new Vector3();
  for (let ring = 0; ring <= rings; ring++) {
    const t = ring / rings;
    for (let segment = 0; segment < segments; segment++) {
      const angle = segment / segments * Math.PI * 2;
      const seam = Math.cos(pleats * angle + 8.5 * t);
      const pinch = Math.exp(-((t - .77) ** 2) / .025);
      const swell = Math.sin(Math.PI * t) ** .68 * (1.11 - t * .38);
      const outline = radius * (swell * (1 + pinch * (.11 * seam + .04 * Math.cos(2 * seam))) + .008);
      tmp.set(Math.cos(angle) * outline + t * t * .07, height * t ** 1.08 + seam * .018 * pinch, Math.sin(angle) * outline);
      vertices.push(tmp.x, tmp.y, tmp.z);
      const tone = .90 + .06 * seam * pinch + .033 * Math.sin(segment * 12.67 + ring * 3);
      colors.push(tone, tone * .93, tone * .80);
      if (ring < rings) {
        const a = ring * segments + segment;
        const b = ring * segments + (segment + 1) % segments;
        indices.push(a, a + segments, b, b, a + segments, b + segments);
      }
    }
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new Float32BufferAttribute(vertices, 3));
  geo.setAttribute('color', new Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}
