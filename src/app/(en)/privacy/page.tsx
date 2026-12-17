import { pageMetadata } from '@/lib/seo';
import { LegalPage } from '@/views/LegalPage';

export const metadata = pageMetadata('en', 'privacy');

export default function Page() {
  return <LegalPage lang="en" page="privacy" />;
}
