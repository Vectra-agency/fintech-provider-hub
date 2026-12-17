import { pageMetadata } from '@/lib/seo';
import { LegalPage } from '@/views/LegalPage';

export const metadata = pageMetadata('en', 'amlPolicy');

export default function Page() {
  return <LegalPage lang="en" page="amlPolicy" />;
}
