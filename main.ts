// main.ts — news-image-20261128 entry program (Node 22, stdlib only).
//
// What it does: copies the pre-rendered front page `src/entry.png`
// (1024x1024 JPEG, 310,112 bytes) to `<output>/entry.png` and proves the
// copy is byte-identical before exiting.
//
// Guards (all must pass or the program exits non-zero and writes nothing):
//   1. The source must exist next to this file at `src/entry.png`.
//   2. The source must start with the JPEG magic bytes FF D8 FF.
//   3. The source must be at most 1 MiB (1,048,576 bytes) and exactly
//      1024x1024 pixels (read from the JPEG SOF0/SOF2 frame header).
//   4. After writing, the output is read back and must be byte-identical
//      to the source, and its SHA-256 digest must equal the source digest.
//
// No network, no randomness, no clock: two runs write the same bytes.
// Output directory comes from MAKEFUN_OUTPUT_DIR, defaulting to /output.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576;
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

// Locate src/entry.png relative to this file, wherever it is run from.
const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "src", "entry.png");

let source: Buffer;
try {
  source = readFileSync(sourcePath);
} catch {
  fail(`cannot read ${sourcePath}`);
}

// Guard 1: JPEG magic FF D8 FF.
if (source.length < 3 || source[0] !== 0xff || source[1] !== 0xd8 || source[2] !== 0xff) {
  fail("source is not a JPEG (missing FF D8 FF magic)");
}

// Guard 2: at most 1 MiB.
if (source.length > MAX_BYTES) {
  fail(`source is ${source.length} bytes, over the 1 MiB limit`);
}

// Guard 3: 1024x1024, parsed from the JPEG frame header (SOF0/SOF2).
function jpegDimensions(buf: Buffer): { width: number; height: number } {
  let i = 2;
  while (i + 9 < buf.length) {
    if (buf[i] !== 0xff) {
      i += 1;
      continue;
    }
    const marker = buf[i + 1];
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd9)) {
      i += 2;
      continue;
    }
    const segLen = buf.readUInt16BE(i + 2);
    if (marker === 0xc0 || marker === 0xc2) {
      return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
    }
    i += 2 + segLen;
  }
  fail("could not find a JPEG frame header (SOF0/SOF2)");
}
const { width, height } = jpegDimensions(source);
if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
  fail(`source is ${width}x${height}, expected ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}`);
}

const digest = createHash("sha256").update(source).digest("hex");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.png");
writeFileSync(outPath, source);

// Guard 4: read back and verify byte identity + digest.
const written = readFileSync(outPath);
if (written.length !== source.length) {
  fail(`read-back is ${written.length} bytes, expected ${source.length}`);
}
if (!written.equals(source)) {
  fail("read-back bytes differ from source");
}
const writtenDigest = createHash("sha256").update(written).digest("hex");
if (writtenDigest !== digest) {
  fail(`read-back sha256 ${writtenDigest} != source sha256 ${digest}`);
}

console.log(`wrote ${outPath} (${written.length} bytes, sha256 ${writtenDigest})`);
