import React from 'react';
import styles from './WhatsAppButton.module.css';

export const WHATSAPP_URL =
  'https://wa.me/971500000000?text=Hi%20TeddyPups%2C%20I%27d%20like%20to%20enquire%20about%20a%20puppy.';

interface WhatsAppButtonProps {
  label?: string;
  href?: string;
  className?: string;
  variant?: 'whatsapp' | 'primary' | 'ghost';
  pulse?: boolean;
  showIcon?: boolean;
}

export function WhatsAppButton({
  label = 'WhatsApp us',
  href = WHATSAPP_URL,
  className = '',
  variant = 'whatsapp',
  pulse = false,
  showIcon = true,
}: WhatsAppButtonProps) {
  const variantClass =
    variant === 'ghost' ? 'btn-ghost' : variant === 'primary' ? 'btn-primary' : 'btn-whatsapp';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn ${variantClass} ${pulse ? styles.pulse : ''} ${className}`.trim()}
    >
      {showIcon && (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.76 14.01c-.24.68-1.39 1.29-1.93 1.37-.5.07-1.13.11-1.82-.11-.42-.14-.96-.31-1.66-.61-2.92-1.26-4.82-4.2-4.96-4.39-.14-.2-1.18-1.57-1.18-2.99 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.82 2.02.9 2.17.07.15.12.32.02.51-.1.19-.15.32-.29.49-.14.17-.3.38-.43.51-.14.14-.29.29-.13.57.17.29.74 1.23 1.6 1.99 1.1.98 2.03 1.29 2.32 1.43.29.15.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38Z" />
        </svg>
      )}
      <span>{label}</span>
    </a>
  );
}
