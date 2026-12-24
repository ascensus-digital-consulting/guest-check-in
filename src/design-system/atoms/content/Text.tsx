import type { ReactNode } from 'react';

const TEXT_VARIANTS = {
  body: 'text-center text-xl',
  emphasis: 'text-center text-3xl font-semibold',
} as const;

export type TextVariant = keyof typeof TEXT_VARIANTS;

export type TextProps = {
  children: ReactNode;
  variant?: TextVariant;
};

export function Text({ children, variant = 'body' }: Readonly<TextProps>) {
  return <p className={TEXT_VARIANTS[variant]}>{children}</p>;
}
