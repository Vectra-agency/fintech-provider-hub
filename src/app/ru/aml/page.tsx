import { pageMetadata } from '@/lib/seo';
import { LegalPage } from '@/views/LegalPage';

export const metadata = pageMetadata('ru', 'amlPolicy');

export default function Page() {
  return <LegalPage lang="ru" page="amlPolicy" />;
}
