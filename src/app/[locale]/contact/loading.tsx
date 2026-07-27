export default function ContactLoading() {
  return (
    <main aria-busy="true">
      <div className="h-[clamp(22rem,38vw,37.5rem)] animate-pulse bg-slate-200" />
      <section className="bg-white px-5 py-14 sm:px-8 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1170px]">
          <div className="mx-auto h-10 w-64 animate-pulse bg-slate-200" />
          <div className="mt-9 grid gap-10 lg:grid-cols-2 lg:gap-12">
            <div className="h-96 animate-pulse bg-slate-100" />
            <div className="h-96 animate-pulse bg-slate-100" />
          </div>
        </div>
      </section>
    </main>
  );
}
