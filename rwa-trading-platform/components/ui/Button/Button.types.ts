export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'cta';
export type ButtonSize    = 'xs' | 'sm' | 'md' | 'lg';

export interface ButtonProps {
  children:      React.ReactNode;
  variant?:      ButtonVariant;
  size?:         ButtonSize;
  fullWidth?:    boolean;
  loading?:      boolean;
  disabled?:     boolean;
  iconLeft?:     React.ReactNode;
  iconRight?:    React.ReactNode;
  onClick?:      () => void;
  type?:         'button' | 'submit' | 'reset';
  className?:    string;
  ariaLabel?:    string;
}
