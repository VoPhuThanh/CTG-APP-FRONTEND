import { Check, Minus } from 'lucide-react';

import type { Locale } from '@/i18n/routing';
import type {
  PublicMembershipBenefit,
  PublicMembershipLevel,
} from '@/modules/memberships/types/membership.types';
import { membershipIncludesBenefit } from '@/modules/memberships/utils/membership-comparison';
import {
  getLocalizedDescription,
  getLocalizedName,
} from '@/shared/utils/localized-field';

type DesktopMembershipComparisonProps = {
  levels: PublicMembershipLevel[];
  benefits: PublicMembershipBenefit[];
  selectedLevelId: string;
  locale: Locale;
  includedLabel: string;
  notIncludedLabel: string;
  detailsLabel: string;
  noDifferencesLabel: string;
  benefitColumnLabel: string;
  tableCaption: string;
};

export function DesktopMembershipComparison({
  levels,
  benefits,
  selectedLevelId,
  locale,
  includedLabel,
  notIncludedLabel,
  detailsLabel,
  noDifferencesLabel,
  benefitColumnLabel,
  tableCaption,
}: Readonly<DesktopMembershipComparisonProps>) {
  if (benefits.length === 0) {
    return (
      <div className="border border-white/25 bg-black/45 px-6 py-10 text-center font-semibold text-white">
        {noDifferencesLabel}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto border border-white/25 bg-white shadow-2xl">
      <table className="w-full min-w-[56rem] border-collapse text-left text-sm">
        <caption className="sr-only">{tableCaption}</caption>
        <thead>
          <tr>
            <th className="sticky left-0 z-20 min-w-72 border-b border-r border-slate-200 bg-slate-950 px-5 py-5 text-xs font-black tracking-wide text-white uppercase">
              {benefitColumnLabel}
            </th>
            {levels.map((level) => {
              const isSelected = level.id === selectedLevelId;

              return (
                <th
                  key={level.id}
                  scope="col"
                  className={`min-w-40 border-b border-r px-4 py-5 text-center text-xs font-black tracking-wide uppercase ${
                    isSelected
                      ? 'border-red-800 bg-red-700 text-white'
                      : 'border-slate-200 bg-white text-slate-800'
                  }`}
                >
                  {getLocalizedName(level, locale)}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {benefits.map((benefit, rowIndex) => {
            const description = getLocalizedDescription(benefit, locale);
            const rowBackground =
              rowIndex % 2 === 0 ? 'bg-white' : 'bg-slate-50';

            return (
              <tr key={benefit.id} className={rowBackground}>
                <th
                  scope="row"
                  className={`sticky left-0 z-10 border-r border-b border-slate-200 px-5 py-4 align-top font-semibold text-slate-800 ${rowBackground}`}
                >
                  <span>{getLocalizedName(benefit, locale)}</span>
                  {description ? (
                    <details className="mt-2 font-normal">
                      <summary className="cursor-pointer text-xs font-bold text-red-800 marker:text-red-700">
                        {detailsLabel}
                      </summary>
                      <p className="mt-2 whitespace-pre-line text-xs leading-5 text-slate-600">
                        {description}
                      </p>
                    </details>
                  ) : null}
                </th>

                {levels.map((level) => {
                  const included = membershipIncludesBenefit(level, benefit.id);
                  const isSelected = level.id === selectedLevelId;

                  return (
                    <td
                      key={level.id}
                      className={`border-r border-b border-slate-200 px-4 py-4 text-center align-middle ${
                        isSelected ? 'bg-red-50' : ''
                      }`}
                    >
                      {included ? (
                        <span className="inline-flex items-center justify-center text-emerald-600">
                          <Check aria-hidden="true" className="size-5" />
                          <span className="sr-only">{includedLabel}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center justify-center text-slate-300">
                          <Minus aria-hidden="true" className="size-5" />
                          <span className="sr-only">{notIncludedLabel}</span>
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
