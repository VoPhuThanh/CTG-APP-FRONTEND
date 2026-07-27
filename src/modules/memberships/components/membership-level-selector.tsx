import type { Locale } from '@/i18n/routing';
import type { PublicMembershipLevel } from '@/modules/memberships/types/membership.types';
import { getLocalizedMembershipName } from '@/modules/memberships/utils/membership-localization';
import { cn } from '@/shared/lib/utils';

type MembershipLevelSelectorProps = {
  levels: PublicMembershipLevel[];
  selectedLevelId: string;
  locale: Locale;
  ariaLabel: string;
  onSelect: (levelId: string) => void;
};

export function MembershipLevelSelector({
  levels,
  selectedLevelId,
  locale,
  ariaLabel,
  onSelect,
}: Readonly<MembershipLevelSelectorProps>) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="grid grid-cols-2 items-stretch gap-x-2 gap-y-2 sm:grid-cols-3 lg:grid-flow-col lg:auto-cols-fr lg:grid-cols-none lg:gap-x-3"
    >
      {levels.map((level, index) => {
        const isSelected = level.id === selectedLevelId;
        const name = getLocalizedMembershipName(level, locale, level.slug);

        return (
          <button
            key={level.id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(level.id)}
            className={cn(
              'group flex min-h-16 w-full items-center justify-center px-2 py-3 text-center font-condensed text-[20px] font-bold uppercase leading-tight',
              levels.length === 6 && index === 5 && 'lg:col-start-3',
              isSelected ? 'text-red-700' : 'text-[#454545] hover:text-red-700',
            )}
          >
            <span
              className={`inline-block border-b-2 pb-1 ${
                isSelected
                  ? 'border-red-700'
                  : 'border-transparent group-hover:border-red-200'
              }`}
            >
              {name}
            </span>
          </button>
        );
      })}
    </div>
  );
}
