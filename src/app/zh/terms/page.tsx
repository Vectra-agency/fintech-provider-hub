import { pageMetadata } from '@/lib/seo';
import { LegalPage } from '@/views/LegalPage';

export const metadata = pageMetadata('zh', 'terms');

export default function Page() {
  return <LegalPage lang="zh" page="terms" />;
}
