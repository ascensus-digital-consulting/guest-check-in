import { Empty } from '@internal/empty';
import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const SEMANTIC_TOKENS = [
  'background',
  'foreground',
  'card',
  'primary',
  'primary-foreground',
  'secondary',
  'secondary-foreground',
  'muted',
  'muted-foreground',
  'accent',
  'accent-foreground',
  'destructive',
  'destructive-foreground',
  'success',
  'success-foreground',
  'border',
  'input',
  'ring',
] as const;

type Pair = {
  label: string;
  // text: 4.5:1 (WCAG AA). non-text: 3:1 (controls and focus). decorative: no minimum.
  kind: 'text' | 'non-text' | 'decorative';
  fg: string;
  bg: string;
};

const CONTRAST_PAIRS: Pair[] = [
  {
    label: 'foreground on background',
    kind: 'text',
    fg: 'foreground',
    bg: 'background',
  },
  {
    label: 'card-foreground on card',
    kind: 'text',
    fg: 'card-foreground',
    bg: 'card',
  },
  {
    label: 'primary-foreground on primary',
    kind: 'text',
    fg: 'primary-foreground',
    bg: 'primary',
  },
  {
    label: 'secondary-foreground on secondary',
    kind: 'text',
    fg: 'secondary-foreground',
    bg: 'secondary',
  },
  {
    label: 'muted-foreground on background',
    kind: 'text',
    fg: 'muted-foreground',
    bg: 'background',
  },
  {
    label: 'muted-foreground on muted',
    kind: 'text',
    fg: 'muted-foreground',
    bg: 'muted',
  },
  {
    label: 'accent-foreground on accent',
    kind: 'text',
    fg: 'accent-foreground',
    bg: 'accent',
  },
  {
    label: 'destructive text on background',
    kind: 'text',
    fg: 'destructive',
    bg: 'background',
  },
  {
    label: 'destructive-foreground on destructive',
    kind: 'text',
    fg: 'destructive-foreground',
    bg: 'destructive',
  },
  {
    label: 'success-foreground on success',
    kind: 'text',
    fg: 'success-foreground',
    bg: 'success',
  },
  {
    label: 'input border on background',
    kind: 'non-text',
    fg: 'input',
    bg: 'background',
  },
  {
    label: 'focus ring on background',
    kind: 'non-text',
    fg: 'ring',
    bg: 'background',
  },
  {
    label: 'border on background',
    kind: 'decorative',
    fg: 'border',
    bg: 'background',
  },
];

// Parses "rgb(r, g, b)" or "rgba(r, g, b, a)" from getComputedStyle.
function parseRgb(value: string): number[] {
  return (value.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number);
}

// WCAG 2.x relative luminance and contrast ratio.
function luminance([r, g, b]: number[]): number {
  const [R, G, B] = [r, g, b].map((c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}

function contrast(a: number[], b: number[]): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

function requiredContrast(kind: Pair['kind']): number | null {
  if (kind === 'text') {
    return 4.5;
  }
  if (kind === 'non-text') {
    return 3;
  }
  return null;
}

function contrastVerdict(
  ratio: number | null,
  required: number | null,
): string {
  if (ratio === null) {
    return '…';
  }
  if (required === null) {
    return 'decorative';
  }
  if (ratio >= required) {
    return 'pass';
  }
  return 'fail';
}

// Measures the colours the browser resolves from the tokens, so the table can't drift from tokens.css.
function ContrastRow({ pair }: Readonly<{ pair: Pair }>) {
  const sampleRef = React.useRef<HTMLSpanElement>(null);
  const [ratio, setRatio] = React.useState<number | null>(null);

  React.useEffect(() => {
    const el = sampleRef.current;
    if (!el) return;
    const style = getComputedStyle(el);
    const background = parseRgb(style.backgroundColor);
    const foreground = parseRgb(
      pair.kind === 'text' ? style.color : style.borderTopColor,
    );
    setRatio(contrast(foreground, background));
  }, [pair]);

  const required = requiredContrast(pair.kind);
  const verdict = contrastVerdict(ratio, required);

  const sampleStyle: React.CSSProperties =
    pair.kind === 'text'
      ? { color: `var(--${pair.fg})`, backgroundColor: `var(--${pair.bg})` }
      : {
          backgroundColor: `var(--${pair.bg})`,
          border: `2px solid var(--${pair.fg})`,
        };

  return (
    <tr className="border-t border-border">
      <td className="py-2 pr-4">
        <span
          ref={sampleRef}
          className="inline-flex size-8 items-center justify-center rounded-md text-sm font-medium"
          style={sampleStyle}
        >
          {pair.kind === 'text' ? 'Aa' : Empty}
        </span>
      </td>
      <td className="py-2 pr-4 text-sm">{pair.label}</td>
      <td className="py-2 pr-4 font-mono text-sm tabular-nums">
        {ratio === null ? '…' : `${ratio.toFixed(2)}:1`}
      </td>
      <td className="py-2 pr-4 text-sm text-muted-foreground">
        {required === null ? 'none' : `${required}:1`}
      </td>
      <td className="py-2 text-sm font-medium">{verdict}</td>
    </tr>
  );
}

function ColourFoundations() {
  return (
    <div className="grid gap-10">
      <section className="grid gap-3">
        <h2 className="text-lg font-semibold">Semantic roles</h2>
        <ul className="grid gap-3">
          {SEMANTIC_TOKENS.map((name) => (
            <li key={name} className="flex items-center gap-3 text-sm">
              <span
                aria-hidden="true"
                className="size-8 rounded-md border border-border"
                style={{ background: `var(--${name})` }}
              />
              <code className="font-mono">--{name}</code>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-3">
        <h2 className="text-lg font-semibold">Contrast</h2>
        <p className="text-sm text-muted-foreground">
          Measured from the resolved colours. Text needs 4.5:1, controls and
          focus rings need 3:1.
        </p>
        <table className="w-full max-w-3xl border-collapse text-left">
          <thead>
            <tr className="text-sm text-muted-foreground">
              <th className="pb-2 pr-4 font-medium">Sample</th>
              <th className="pb-2 pr-4 font-medium">Pair</th>
              <th className="pb-2 pr-4 font-medium">Ratio</th>
              <th className="pb-2 pr-4 font-medium">Needs</th>
              <th className="pb-2 font-medium">Result</th>
            </tr>
          </thead>
          <tbody>
            {CONTRAST_PAIRS.map((pair) => (
              <ContrastRow key={pair.label} pair={pair} />
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

const meta = {
  title: 'Foundations/Colour',
  component: ColourFoundations,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof ColourFoundations>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Roles: Story = {};
