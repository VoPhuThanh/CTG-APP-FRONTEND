import { MainPageBanner } from '@/shared/components/pages/main-page-banner';

export default function ServicesLoading() {
  return (
    <main aria-busy="true">
      <MainPageBanner page="services" imageAlt="" priority />

      <section className="bg-[#f7f7f5] px-5 py-14 sm:px-8 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl animate-pulse motion-reduce:animate-none">
          <div className="mx-auto h-4 w-32 bg-slate-200" />
          <div className="mx-auto mt-4 h-10 max-w-md bg-slate-200" />
          <div className="mx-auto mt-4 h-5 max-w-xl bg-slate-100" />

          <div className="mt-12 grid grid-cols-1 gap-4 min-[360px]:grid-cols-2 md:grid-cols-3 lg:gap-6">
            {Array.from({ length: 6 }, (_, index) => (
              <div key={index} className="aspect-square bg-slate-200" />
            ))}
          </div>

          <div className="mt-16 grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }, (_, index) => (
              <div
                key={index}
                className="mx-auto h-[556px] w-full max-w-[390px] overflow-hidden border border-slate-200 bg-white p-4"
              >
                <div className="aspect-[358/268] w-full bg-slate-200" />

                <div className="space-y-3 px-2 pt-5">
                  <div className="h-3 w-24 bg-slate-100" />
                  <div className="h-6 w-2/3 bg-slate-200" />
                  <div className="h-4 w-full bg-slate-100" />
                  <div className="h-4 w-4/5 bg-slate-100" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
