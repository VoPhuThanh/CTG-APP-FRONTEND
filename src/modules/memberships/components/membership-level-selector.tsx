import type { Locale } from '@/i18n/routing';
import type { PublicMembershipLevel } from '@/modules/memberships/types/membership.types';
import { getLocalizedName } from '@/shared/utils/localized-field';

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
  if (levels.length === 1) {
    return (
      <div className="inline-flex min-h-12 items-center border-b-3 border-red-700 px-4 text-sm font-black tracking-wide text-red-800 uppercase">
        {getLocalizedName(levels[0], locale)}
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="flex snap-x gap-2 overflow-x-auto pb-2 [scrollbar-width:thin]"
    >
      {levels.map((level) => {
        const isSelected = level.id === selectedLevelId;
        const name = getLocalizedName(level, locale);

        return (
          <button
            key={level.id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(level.id)}
            className={`min-h-12 min-w-36 snap-start border px-4 py-3 text-sm leading-5 font-extrabold tracking-wide uppercase transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 ${
              isSelected
                ? 'border-red-700 bg-red-700 text-white shadow-md'
                : 'border-slate-200 bg-white text-slate-700 hover:border-red-300 hover:text-red-800'
            }`}
          >
            {name}
          </button>
        );
      })}
    </div>
  );
}
