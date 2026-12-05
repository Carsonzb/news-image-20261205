import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

function validateSource(src: string): number {
  const stat = statSync(src);
  if (!stat.isFile()) {
    throw new Error(`Source is not a regular file: ${src}`);
  }
  if (stat.size === 0) {
    throw new Error(`Source file is empty: ${src}`);
  }
  return stat.size;
}

function verifyCopy(src: string, dest: string, expectedSize: number): void {
  const destSize = statSync(dest).size;
  if (destSize !== expectedSize) {
    throw new Error(
      `Copy size mismatch: ${src} (${expectedSize} bytes) -> ${dest} (${destSize} bytes)`,
    );
  }
  console.log(`${src} -> ${dest} (${destSize} bytes)`);
}

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const dest = join(outDir, "entry.png");

const srcSize = validateSource(src);
mkdirSync(outDir, { recursive: true });
copyFileSync(src, dest);
verifyCopy(src, dest, srcSize);
