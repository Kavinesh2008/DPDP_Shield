import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type LinkButtonProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-sky-500 text-slate-950 font-semibold hover:bg-sky-400 active:bg-sky-600 shadow-sm shadow-sky-500/20 border border-sky-400/40',
  secondary:
    'bg-slate-900/80 text-slate-100 font-medium hover:bg-slate-800 border border-slate-700/80 hover:border-slate-600',
  ghost:
    'bg-transparent text-slate-300 font-medium hover:text-white hover:bg-slate-800/60 border border-transparent',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-1.5 text-sm rounded-md gap-1.5',
  md: 'px-4 py-2 text-sm rounded-lg gap-2',
  lg: 'px-5 py-2.5 text-sm sm:text-base rounded-lg gap-2',
};

export function Button(props: ButtonProps | LinkButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    children,
    className = '',
    ...rest
  } = props;

  const classes = [
    'inline-flex items-center justify-center whitespace-nowrap transition-colors duration-150',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070B14]',
    'disabled:opacity-50 disabled:pointer-events-none cursor-pointer',
    variantStyles[variant],
    sizeStyles[size],
    className,
  ].join(' ');

  if ('href' in rest && rest.href !== undefined) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonProps.type ?? 'button'} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
