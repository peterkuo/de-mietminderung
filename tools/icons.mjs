// Minimalist Muji-style house + § document icon for de-mietminderung.
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

function pointInTriangle(px, py, ax, ay, bx, by, cx, cy) {
  const v0x = cx - ax, v0y = cy - ay;
  const v1x = bx - ax, v1y = by - ay;
  const v2x = px - ax, v2y = py - ay;
  const dot00 = v0x * v0x + v0y * v0y;
  const dot01 = v0x * v1x + v0y * v1y;
  const dot02 = v0x * v2x + v0y * v2y;
  const dot11 = v1x * v1x + v1y * v1y;
  const dot12 = v1x * v2x + v1y * v2y;
  const inv = 1 / (dot00 * dot11 - dot01 * dot01);
  const u = (dot11 * dot02 - dot01 * dot12) * inv;
  const v = (dot00 * dot12 - dot01 * dot02) * inv;
  return u >= 0 && v >= 0 && u + v <= 1;
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const nx = (x + 0.5) / n;
      const ny = (y + 0.5) / n;

      // Clean house silhouette in warm sand on deep forest green
      const inOuterRoof = pointInTriangle(nx, ny, 0.5, 0.19, 0.18, 0.48, 0.82, 0.48);
      const inInnerRoof = pointInTriangle(nx, ny, 0.5, 0.27, 0.26, 0.48, 0.74, 0.48);
      const onRoof = inOuterRoof && !inInnerRoof;

      const inWalls = nx >= 0.25 && nx <= 0.75 && ny >= 0.46 && ny <= 0.79;
      const inInnerRoom = nx >= 0.32 && nx <= 0.68 && ny >= 0.50 && ny <= 0.72;
      const onWall = inWalls && !inInnerRoom;

      // Horizontal DIN letter lines inside house
      const line1 = nx >= 0.38 && nx <= 0.62 && ny >= 0.55 && ny <= 0.59;
      const line2 = nx >= 0.38 && nx <= 0.56 && ny >= 0.63 && ny <= 0.67;

      const ink = onRoof || onWall || line1 || line2;
      data.writeUIntBE(ink ? 0xf5f3ec : 0x2f5241, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
