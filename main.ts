/**
 * make.fun entry — news-image-20261204
 * "Sum up 4 December 2026 world news in one image"
 *
 * The artwork is already finished (entry.png). This program's only job is to
 * deliver a byte-for-byte copy of it to the judge's output directory, named
 * entry.png. It also reads the PNG header so the logs say what was shipped.
 */

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

/** Where the finished image lives: right next to this script. */
const SOURCE = join(import.meta.dirname, 'entry.png');

/** Default drop-off point when the harness doesn't provide one. */
const DEFAULT_OUTPUT_DIR = '/output';

type PngInfo = { width: number; height: number; bytes: number };

/**
 * Read width and height out of a PNG's IHDR chunk.
 *
 * A PNG starts with an 8-byte signature, then the IHDR chunk: a 4-byte chunk
 * length, the 4-byte type "IHDR", and the width and height as unsigned 32-bit
 * big-endian integers. Checking the chunk type also tells us the file really
 * is a PNG before we trust the numbers.
 */
function inspectPng(png: Buffer): PngInfo {
  const hasIhdr = png.length >= 24 && png.toString('latin1', 12, 16) === 'IHDR';
  if (!hasIhdr) {
    throw new Error('entry.png is not a valid PNG (missing IHDR chunk)');
  }

  return {
    width: png.readUInt32BE(16),
    height: png.readUInt32BE(20),
    bytes: png.length,
  };
}

async function main(): Promise<void> {
  // Pull the whole image into memory first: it gives us both the bytes to copy
  // and the header to describe, with a single read of the source file.
  const png = await readFile(SOURCE);
  const { width, height, bytes } = inspectPng(png);

  // Honour the harness's directory when present, otherwise use /output.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || DEFAULT_OUTPUT_DIR;
  await mkdir(outputDir, { recursive: true });

  const destination = join(outputDir, 'entry.png');
  await writeFile(destination, png);

  // The image description goes to stderr so it never pollutes anything the
  // harness might read from stdout.
  console.error(`entry.png ${width}x${height}, ${bytes} bytes -> ${destination}`);
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`copy failed: ${message}`);
  // Set the status rather than calling process.exit(): Node then finishes
  // writing stderr before exiting, which matters when it is piped on Windows.
  process.exitCode = 1;
});
