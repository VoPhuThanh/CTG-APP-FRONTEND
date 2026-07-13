import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-[calc(100vh-96px)] items-center justify-center bg-slate-50 px-6 py-24">
      <section className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-black uppercase tracking-[0.35em] text-red-800">
          404
        </p>

        <h1 className="mt-5 text-4xl font-black uppercase tracking-tight text-slate-800 md:text-5xl">
          Không tìm thấy trang
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-600">
          Trang bạn đang tìm kiếm không tồn tại, đã bị di chuyển, hoặc chưa được
          xuất bản.
        </p>

        <div className="mt-9">
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center rounded-full bg-red-800 px-8 text-sm font-black uppercase tracking-wide text-white transition hover:bg-red-900"
          >
            Về trang chủ
          </Link>
        </div>
      </section>
    </main>
  );
}
