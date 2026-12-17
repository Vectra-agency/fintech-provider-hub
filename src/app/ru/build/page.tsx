import { pageMetadata } from '@/lib/seo';
import { BuildPage } from '@/views/BuildPage';

export const metadata = pageMetadata('ru', 'build');

export default function Page() {
  return <BuildPage lang="ru" />;
}
