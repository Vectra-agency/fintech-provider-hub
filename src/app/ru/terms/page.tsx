import { pageMetadata } from '@/lib/seo';
import { LegalPage } from '@/views/LegalPage';

export const metadata = pageMetadata('ru', 'terms');

export default function Page() {
  return <LegalPage lang="ru" page="terms" />;
}
