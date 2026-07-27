import { Locale } from '@/i18n/routing';
import Image from 'next/image';

type PaymentMethodsPageProps = {
  params: Promise<{
    locale: Locale;
  }>;
};

export default async function PaymentMethodsPage({
  params,
}: Readonly<PaymentMethodsPageProps>) {
  await params;

  return (
    <main className="flex w-full justify-center px-4 py-8">
      <Image
        src="/images/ctg-payment-methods.jpg"
        alt="Payment methods"
        width={706}
        height={940}
        className="h-auto max-w-full object-cover"
        priority
      />
    </main>
  );
}
