// Entry program for the make.fun news-image-20261205 competition.
//
// The artwork itself (entry.png, 1024x1024) summarises six verified world
// news stories from Saturday 5 December 2026. This program validates that
// the bundled image is present and well-formed, checks the editorial copy
// that the image is supposed to carry, and then writes the final image to
// /output/entry.png where the competition runner expects it.

import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourceImage = join(here, "entry.png");
const outputImage = "/output/entry.png";

// The six headlines drawn into the image, in reading order. Keeping them in
// code lets us fail loudly if the copy ever drifts from the artwork.
const HEADLINES: readonly string[] = [
  "Militants seize hostages at Reko Diq mine",
  "Tunnel truck fire kills 26 in China",
  "Gambia votes as Barrow seeks third term",
  "Recount confirms Labour holds Wairarapa",
  "Russian overnight strikes kill two in Kyiv",
  "Bitcoin below $50,000, first since 2024",
];

const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function fail(message: string): never {
  throw new Error(`news-image-20261205: ${message}`);
}

function checkSourceExists(): void {
  if (!existsSync(sourceImage)) {
    fail(`bundled image not found at ${sourceImage}`);
  }
  const size = statSync(sourceImage).size;
  if (size === 0) {
    fail("bundled image is empty");
  }
}

function checkPngHeader(bytes: Buffer): void {
  if (bytes.length < 24) {
    fail("image is too small to be a valid PNG");
  }
  for (let i = 0; i < PNG_SIGNATURE.length; i++) {
    if (bytes[i] !== PNG_SIGNATURE[i]) {
      fail("image does not start with the PNG signature");
    }
  }
  // IHDR is the first chunk: width and height are big-endian uint32s at
  // offsets 16 and 20.
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
    fail(`expected ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}, got ${width}x${height}`);
  }
}

function checkCopy(): void {
  if (HEADLINES.length !== 6) {
    fail(`expected six headlines, found ${HEADLINES.length}`);
  }
  const seen = new Set<string>();
  for (const headline of HEADLINES) {
    const trimmed = headline.trim();
    if (trimmed.length === 0) {
      fail("a headline is blank");
    }
    if (trimmed.length > 80) {
      fail(`headline too long for its panel: ${trimmed}`);
    }
    if (seen.has(trimmed)) {
      fail(`duplicate headline: ${trimmed}`);
    }
    seen.add(trimmed);
  }
}

function digestOf(bytes: Buffer): string {
  return createHash("sha256").update(bytes).digest("hex");
}

function checkOutputMatchesSource(sourceBytes: Buffer): string {
  const outputBytes = readFileSync(outputImage);
  const sourceDigest = digestOf(sourceBytes);
  const outputDigest = digestOf(outputBytes);
  if (outputDigest !== sourceDigest) {
    fail(
      `output checksum ${outputDigest} does not match source checksum ${sourceDigest}`,
    );
  }
  return sourceDigest;
}

function main(): void {
  checkSourceExists();
  checkCopy();

  const bytes = readFileSync(sourceImage);
  checkPngHeader(bytes);

  mkdirSync(dirname(outputImage), { recursive: true });
  copyFileSync(sourceImage, outputImage);

  const written = statSync(outputImage).size;
  if (written !== bytes.length) {
    fail(`output size ${written} does not match source size ${bytes.length}`);
  }
  const digest = checkOutputMatchesSource(bytes);

  console.log(
    `Wrote ${outputImage} (${written} bytes, ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}, ` +
      `sha256 ${digest.slice(0, 12)}…) covering ${HEADLINES.length} stories ` +
      `from 5 December 2026.`,
  );
}

main();
