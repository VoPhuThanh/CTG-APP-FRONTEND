import { Check } from 'lucide-react';

import type { Locale } from '@/i18n/routing';
import type {
  PublicMembershipBenefit,
  PublicMembershipLevel,
} from '@/modules/memberships/types/membership.types';
import {
  getLocalizedMembershipDescription,
  getLocalizedMembershipName,
} from '@/modules/memberships/utils/membership-localization';
import { membershipIncludesBenefit } from '@/modules/memberships/utils/membership-comparison';

type MembershipBenefitsTableProps = {
  levels: PublicMembershipLevel[];
  benefits: PublicMembershipBenefit[];
  locale: Locale;
  benefitColumnLabel: string;
  tableCaption: string;
  includedLabel: string;
  notIncludedLabel: string;
};

export function MembershipBenefitsTable({
  levels,
  benefits,
  locale,
  benefitColumnLabel,
  tableCaption,
  includedLabel,
  notIncludedLabel,
}: Readonly<MembershipBenefitsTableProps>) {
  const minimumTableWidth =
    levels.length > 6 ? `${22 + levels.length * 5.5}rem` : undefined;

  return (
    <div className="max-w-full overflow-x-auto border-l-4 border-red-700 bg-white shadow-2xl [overscroll-behavior-inline:contain]">
      <table
        className="w-full table-fixed border-collapse text-left"
        style={{ minWidth: minimumTableWidth }}
      >
        <caption className="sr-only">{tableCaption}</caption>
        <colgroup>
          <col className="w-[38%] sm:w-[34%] lg:w-[30%]" />
          {levels.map((level) => (
            <col key={level.id} />
          ))}
        </colgroup>
        <thead>
          <tr className="bg-white">
            <th
              scope="col"
              className="border-r border-b border-slate-200 px-2 py-3 text-[0.58rem] leading-3 font-black text-slate-700 uppercase sm:px-4 sm:py-4 sm:text-[0.68rem] lg:px-5 lg:text-xs"
            >
              {benefitColumnLabel}
            </th>
            {levels.map((level) => (
              <th
                key={level.id}
                scope="col"
                className="border-r border-b border-slate-200 px-0.5 py-3 text-center text-[0.48rem] leading-[0.72rem] font-black break-words text-slate-700 uppercase sm:px-2 sm:py-4 sm:text-[0.62rem] sm:leading-4 lg:px-3 lg:text-xs"
              >
                {getLocalizedMembershipName(level, locale, level.slug)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {benefits.map((benefit, rowIndex) => {
            const name = getLocalizedMembershipName(benefit, locale);
            const description = getLocalizedMembershipDescription(
              benefit,
              locale,
            );
            const showDescription =
              Boolean(description) && description !== name;

            return (
              <tr
                key={benefit.id}
                className={rowIndex % 2 === 0 ? 'bg-white' : 'bg-slate-100'}
              >
                <th
                  scope="row"
                  className="border-r border-b border-slate-200 px-2 py-3 align-top text-[0.56rem] leading-[0.86rem] font-medium break-words text-slate-700 sm:px-4 sm:py-4 sm:text-xs sm:leading-5 lg:px-5 lg:text-sm lg:leading-5"
                >
                  <span>{name}</span>
                  {showDescription ? (
                    <span className="mt-1 block whitespace-pre-line text-[0.5rem] leading-[0.78rem] font-normal text-slate-500 sm:text-[0.68rem] sm:leading-4 lg:text-xs">
                      {description}
                    </span>
                  ) : null}
                </th>

                {levels.map((level) => {
                  const included = membershipIncludesBenefit(level, benefit.id);

                  return (
                    <td
                      key={level.id}
                      className="border-r border-b border-slate-200 p-1 text-center align-middle sm:px-2 sm:py-3"
                    >
                      {included ? (
                        <span className="inline-flex items-center justify-center text-emerald-600">
                          <Check
                            aria-hidden="true"
                            className="size-3 sm:size-4 lg:size-5"
                            strokeWidth={3}
                          />
                          <span className="sr-only">{includedLabel}</span>
                        </span>
                      ) : (
                        <span className="sr-only">{notIncludedLabel}</span>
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
