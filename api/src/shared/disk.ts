import { statfsSync } from "node:fs";

import { asNumber } from "./number.js";

export function freeBytesOf(path: string): number {
  const stat = statfsSync(path);
  return asNumber(stat.bavail) * asNumber(stat.bsize);
}

export function tryFreeBytesOf(path: string): number | undefined {
  try {
    return freeBytesOf(path);
  } catch {
    return undefined;
  }
}

export function assertMinimumFreeSpace(path: string, minFreeBytes: number, label: string): number {
  const freeBytes = freeBytesOf(path);
  if (freeBytes < minFreeBytes) {
    throw new Error(
      `Path preflight failed for ${label} (${path}): insufficient free space (${freeBytes} < ${minFreeBytes})`,
    );
  }
  return freeBytes;
}
