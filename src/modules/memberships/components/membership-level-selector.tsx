import type { Locale } from '@/i18n/routing';
import type { PublicMembershipLevel } from '@/modules/memberships/types/membership.types';
import { getLocalizedMembershipName } from '@/modules/memberships/utils/membership-localization';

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
      className="grid grid-cols-2 items-stretch gap-x-2 gap-y-1 sm:grid-cols-3 lg:grid-cols-5"
    >
      {levels.map((level) => {
        const isSelected = level.id === selectedLevelId;
        const name = getLocalizedMembershipName(level, locale, level.slug);

        return (
          <button
            key={level.id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(level.id)}
            className={`group min-h-14 w-full px-2 py-3 text-center text-sm leading-5 font-extrabold break-words uppercase transition sm:min-h-16 sm:px-3 sm:text-base sm:leading-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 ${
              isSelected ? 'text-red-700' : 'text-slate-700 hover:text-red-700'
            }`}
          >
            <span
              className={`inline-block border-b-2 pb-0.5 ${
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
