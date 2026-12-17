import { pageMetadata } from '@/lib/seo';
import { WhiteLabelPage } from '@/views/WhiteLabelPage';

export const metadata = pageMetadata('ru', 'whitelabel');

export default function Page() {
  return <WhiteLabelPage lang="ru" />;
}
