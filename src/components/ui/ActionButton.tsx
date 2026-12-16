import React from 'react';
import Link from 'next/link';
import { ArrowRightIcon } from './Icons';

type ActionButtonProps = {
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  variant?: 'primary' | 'secondary' | 'tertiary' | 'tertiary-dark' | 'link' | 'link-dark';
  size?: 'xs' | 'sm' | 'default' | 'lg';
  showArrow?: boolean;
  className?: string;
  children: React.ReactNode;
  disabled?: boolean;
};

export function ActionButton({
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'default',
  showArrow = true,
  className = '',
  children,
  disabled = false,
}: ActionButtonProps) {
  const isLinkVariant = variant === 'link' || variant === 'link-dark';

  const variantClasses: Record<NonNullable<ActionButtonProps['variant']>, string> = {
    primary: 'sabi-btn sabi-btn-primary',
    secondary: 'sabi-btn sabi-btn-secondary',
    tertiary: 'sabi-btn sabi-btn-tertiary',
    'tertiary-dark': 'sabi-btn sabi-btn-tertiary-dark',
    link: 'sabi-link-cta text-[#1D8552] hover:text-[#14663E]',
    'link-dark': 'sabi-link-cta text-[#22C57A] hover:text-[#4ADE9B]',
  };

  const sizeClasses: Record<NonNullable<ActionButtonProps['size']>, string> = {
    xs: 'sabi-btn-xs',
    sm: 'sabi-btn-sm',
    default: '',
    lg: 'sabi-btn-lg',
  };

  const composed = `${variantClasses[variant]} ${!isLinkVariant ? sizeClasses[size] : ''} ${className}`.trim();

  const inner = (
    <>
      <span>{children}</span>
      {showArrow && (
        <span className="btn-arrow">
          <ArrowRightIcon size={12} />
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} onClick={onClick} className={composed}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={composed}>
      {inner}
    </button>
  );
}
