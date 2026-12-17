import { pageMetadata } from '@/lib/seo';
import { AmlPage } from '@/views/AmlPage';

export const metadata = pageMetadata('ru', 'aml');

export default function Page() {
  return <AmlPage lang="ru" />;
}
