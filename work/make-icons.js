const fs = require("node:fs");
const path = require("node:path");
const zlib = require("node:zlib");

function crc32(buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const name = Buffer.from(type);
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const checksum = Buffer.alloc(4);
  checksum.writeUInt32BE(crc32(Buffer.concat([name, data])));
  return Buffer.concat([length, name, data, checksum]);
}

function makeIcon(size) {
  const rowBytes = size * 4 + 1;
  const raw = Buffer.alloc(rowBytes * size);
  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.34;
  const thickness = size * 0.12;
  const corner = size * 0.22;
  for (let y = 0; y < size; y += 1) {
    const offset = y * rowBytes;
    raw[offset] = 0;
    for (let x = 0; x < size; x += 1) {
      const nx = Math.max(corner - x, 0, x - (size - corner - 1));
      const ny = Math.max(corner - y, 0, y - (size - corner - 1));
      const inside = nx * nx + ny * ny <= corner * corner;
      const dx = x - cx;
      const dy = y - cy;
      const r = Math.sqrt(dx * dx + dy * dy);
      const angle = Math.atan2(dy, dx);
      const isC = r <= radius && r >= radius - thickness && Math.abs(angle) > 0.72;
      const color = isC ? [255, 255, 255] : (inside ? [49, 94, 232] : [0, 0, 0]);
      const p = offset + 1 + x * 4;
      raw[p] = color[0];
      raw[p + 1] = color[1];
      raw[p + 2] = color[2];
      raw[p + 3] = inside ? 255 : 0;
    }
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(size, 0);
  header.writeUInt32BE(size, 4);
  header[8] = 8;
  header[9] = 6;
  const png = Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", header),
    chunk("IDAT", zlib.deflateSync(raw)),
    chunk("IEND", Buffer.alloc(0)),
  ]);
  fs.writeFileSync(path.join(__dirname, "..", `carevoice-${size}.png`), png);
}

makeIcon(192);
makeIcon(512);
