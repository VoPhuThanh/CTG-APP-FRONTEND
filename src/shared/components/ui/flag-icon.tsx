import { cn } from '@/shared/lib/utils';

type FlagIconProps = {
  countryCode: 'vn' | 'gb';
  className?: string;
};

export function FlagIcon({ countryCode, className }: Readonly<FlagIconProps>) {
  return (
    <span
      className={cn('fi', `fi-${countryCode}`, className)}
      aria-hidden="true"
    />
  );
}
