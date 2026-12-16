/**
 * Reads the design tokens out of tokens.css at build time, so the styleguide always shows
 * what the CSS actually contains. tokens.css stays the single source of truth.
 */
import tokensCss from '../styles/tokens.css?raw';

export interface ColorToken {
  name: string;
  value: string;
  note: string;
}

export interface TextToken {
  name: string;
  value: string;
  note: string;
}

const colorRe = /--color-([a-z-]+):\s*(#[0-9a-f]{6});\s*\/\*\s*(.*?)\s*\*\//gi;
const textRe = /--text-([a-z0-9-]+):\s*(clamp\([^;]+\));\s*\/\*\s*(.*?)\s*\*\//gi;

export const colorTokens: ColorToken[] = [...tokensCss.matchAll(colorRe)].map((m) => ({
  name: m[1]!,
  value: m[2]!.toUpperCase(),
  note: m[3]!,
}));

export const textTokens: TextToken[] = [...tokensCss.matchAll(textRe)].map((m) => ({
  name: m[1]!,
  value: m[2]!,
  note: m[3]!,
}));
