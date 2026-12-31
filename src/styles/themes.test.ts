import { expect, it } from 'vitest';
import { readFileSync } from 'node:fs';

const tokensCss = readFileSync('src/styles/tokens.css', 'utf8');
const themeCss = readFileSync('src/styles/themes.css', 'utf8');

function properties(css: string, selector: string) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const body = new RegExp(`${escaped}\\s*\\{([^}]*)\\}`).exec(css)?.[1];
  if (!body) throw new Error(`Missing ${selector}`);
  return new Map(Array.from(body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g), ([, key, value]) => [key, value.trim()]));
}

function luminance(hex: string) {
  const values = hex.slice(1).match(/.{2}/g)?.map((pair) => {
    const channel = Number.parseInt(pair, 16) / 255;
    return channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4;
  });
  if (!values || values.length !== 3) throw new Error(`Invalid color ${hex}`);
  return .2126 * values[0] + .7152 * values[1] + .0722 * values[2];
}

function contrast(foreground: string, background: string) {
  const values = [luminance(foreground), luminance(background)];
  return (Math.max(...values) + .05) / (Math.min(...values) + .05);
}

const light = properties(tokensCss, ':root');
const dark = properties(themeCss, "html[data-theme='dark']");
const dayOverride = properties(themeCss, "html[data-theme='dark'] [data-surface='day']");
const nightOverride = properties(themeCss, "html[data-theme='light'] [data-surface='night']");

it.each([
  ['light', light],
  ['dark', dark],
  ['light theme night section', nightOverride],
  ['dark theme day section', dayOverride],
] as const)('%s semantic text, controls and focus meet contrast targets', (_name, theme) => {
  for (const [foreground, background] of [
    ['--text', '--bg'], ['--text', '--raised'], ['--muted', '--surface'], ['--muted', '--raised'],
    ['--accent-foreground', '--accent'], ['--accent-foreground', '--accent-hover'],
  ]) expect(contrast(theme.get(foreground)!, theme.get(background)!), `${foreground} on ${background}`).toBeGreaterThanOrEqual(4.5);
  for (const background of ['--bg', '--raised']) {
    expect(contrast(theme.get('--focus')!, theme.get(background)!), `focus on ${background}`).toBeGreaterThanOrEqual(3);
  }
});

it('defines the requested palette and theme gradients', () => {
  expect(light.get('--bg')).toBe('#fffbf5');
  expect(dark.get('--bg')).toBe('#17181c');
  expect(light.get('--hero-gradient')).toContain('#ffe4cc');
  expect(dark.get('--hero-gradient')).toContain('#59301f');
  expect(light.get('--cta-gradient')).toContain('#f59e42');
  expect(dark.get('--freshness-gradient')).toContain('#315a43');
  expect(contrast('#1e1b18', '#e85d2a')).toBeGreaterThanOrEqual(4.5);
  expect(contrast('#1e1b18', '#f59e42')).toBeGreaterThanOrEqual(4.5);
  expect(contrast('#1e1b18', '#ff7948')).toBeGreaterThanOrEqual(4.5);
  expect(contrast('#9f3518', '#ffe4cc')).toBeGreaterThanOrEqual(4.5);
});
