import type { ProblemGuide } from "./types";
import { SAMPLE_PROBLEM_GUIDES } from "./samples";
import { BATCH_01_GUIDES } from "./batch-01";
import { BATCH_02_GUIDES } from "./batch-02";
import { BATCH_03_GUIDES } from "./batch-03";
import { BATCH_04_GUIDES } from "./batch-04";
import { BATCH_05_GUIDES } from "./batch-05";
import { BATCH_06_GUIDES } from "./batch-06";
import { BATCH_07_GUIDES } from "./batch-07";
import { BATCH_08_GUIDES } from "./batch-08";
import { BATCH_09_GUIDES } from "./batch-09";
import { BATCH_10_GUIDES } from "./batch-10";
import { BATCH_11_GUIDES } from "./batch-11";
import { BATCH_12_GUIDES } from "./batch-12";

export const ALL_PROBLEM_GUIDES: Record<number, ProblemGuide> = {
  ...SAMPLE_PROBLEM_GUIDES,
  ...BATCH_01_GUIDES,
  ...BATCH_02_GUIDES,
  ...BATCH_03_GUIDES,
  ...BATCH_04_GUIDES,
  ...BATCH_05_GUIDES,
  ...BATCH_06_GUIDES,
  ...BATCH_07_GUIDES,
  ...BATCH_08_GUIDES,
  ...BATCH_09_GUIDES,
  ...BATCH_10_GUIDES,
  ...BATCH_11_GUIDES,
  ...BATCH_12_GUIDES,
};

export function getProblemGuide(
  leetcodeId: number | null | undefined
): ProblemGuide | null {
  if (!leetcodeId) return null;
  return ALL_PROBLEM_GUIDES[leetcodeId] ?? null;
}

export function hasProblemGuide(leetcodeId: number | null | undefined): boolean {
  if (!leetcodeId) return false;
  return Boolean(ALL_PROBLEM_GUIDES[leetcodeId]);
}
