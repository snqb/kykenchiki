export type Seed = string | number;

export interface Options {
  /** Use the same phrase and options to get the same portrait. */
  seed?: Seed;
  /** If omitted, the seed picks a profile. */
  gender?: 'female' | 'male';
  /** Width and height in pixels (1–8192). Default: 512. */
  size?: number;
  /** #RGB, #RRGGBB or transparent. Default: #ffdf8e. */
  background?: `#${string}` | 'transparent';
  /** Draw the character in black and white. */
  ink?: boolean;
}

/** A complete, standalone SVG string. */
export function generate(options?: Options | Seed): string;
/** A data URI for an image src. */
export function dataUri(options?: Options | Seed): string;
/** A short, public avatar seed, not a password. */
export function randomSeed(): string;
