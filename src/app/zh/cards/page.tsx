import { pageMetadata } from '@/lib/seo';
import { CardsPage } from '@/views/CardsPage';

export const metadata = pageMetadata('zh', 'cards');

export default function Page() {
  return <CardsPage lang="zh" />;
}
