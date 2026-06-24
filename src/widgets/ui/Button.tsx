import { FC, ReactNode, ButtonHTMLAttributes } from 'react';
import { cn } from '@/shared/lib/cn';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'destructive'
  | 'link'
  | 'outlineera'
  | 'login';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';
type IconPosition = 'left' | 'right';

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  icon?: ReactNode;
  iconPosition?: IconPosition;
  iconOnly?: boolean;
  loading?: boolean;
  children?: ReactNode;
  className?: string;
  label?: string;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-era-secondary text-primary-foreground hover:bg-primary/90 focus-visible:ring-primary',
  secondary:
    'bg-secondary text-secondary-foreground hover:bg-secondary/80 focus-visible:ring-secondary',
  outline:
    'bg-era-secondary border border-[var(--form-border)] bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground focus-visible:ring-ring',
  outlineera:
    'bg-transparent border border-[var(--form-border)]  px-[16px] py-[11px] text-[14px] rounded-[16px]',
  ghost:
    'bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground focus-visible:ring-ring',
  login:
    'bg-gradient-to-br from-[#8C4D99] to-[#4D3380] text-foreground hover:opacity-90 focus-visible:ring-ring',
  destructive:
    'bg-destructive text-destructive-foreground hover:bg-destructive/90 focus-visible:ring-destructive',
  link: 'bg-transparent text-primary underline-offset-4 hover:underline focus-visible:ring-primary p-0 h-auto',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-xs rounded-md',
  md: 'w-[36px] h-[36px] px-4 text-sm rounded-[50%]',
  lg: 'max-w-[159px] w-full h-12 px-6 text-base rounded-xl',
  icon: 'h-[18px] w-[8px] rounded-lg ',
};

const Spinner: FC = () => (
  <svg
    className="animate-spin h-4 w-4 shrink-0"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    />
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8v8H4z"
    />
  </svg>
);

const Button: FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  icon,
  iconPosition = 'left',
  iconOnly = false,
  loading = false,
  label,
  children,
  className,
  disabled,
  ...props
}) => {
  const resolvedSize = iconOnly ? 'icon' : size;

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
        'disabled:pointer-events-none disabled:opacity-50 select-none ',
        variantClasses[variant],
        sizeClasses[resolvedSize],
        fullWidth && 'w-full',
        className,
      )}
      disabled={disabled || loading}
      aria-busy={loading}
      {...props}
    >
      {loading && <Spinner />}

      {!loading && icon && iconPosition === 'left' && (
        <span className="shrink-0 text-era-fgMute" aria-hidden="true">
          {icon}
        </span>
      )}
      {label && (
        <span
          className={cn(
            'shrink-0 text-[var(----primary-primary-foreground)] font text-[var(--body-small-size)] px-[16px] py-[11px]',
          )}
          aria-hidden="true"
        >
          {label}
        </span>
      )}
      {!iconOnly && children && <span>{children}</span>}

      {!loading && icon && iconPosition === 'right' && (
        <span className="shrink-0" aria-hidden="true">
          {icon}
        </span>
      )}
    </button>
  );
};

export default Button;
