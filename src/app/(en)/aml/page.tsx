import { pageMetadata } from '@/lib/seo';
import { AmlPage } from '@/views/AmlPage';

export const metadata = pageMetadata('en', 'aml');

export default function Page() {
  return <AmlPage lang="en" />;
}
