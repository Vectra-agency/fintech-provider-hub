import { pageMetadata } from '@/lib/seo';
import { LegalPage } from '@/views/LegalPage';

export const metadata = pageMetadata('zh', 'amlPolicy');

export default function Page() {
  return <LegalPage lang="zh" page="amlPolicy" />;
}
