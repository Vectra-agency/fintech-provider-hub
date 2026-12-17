import { pageMetadata } from '@/lib/seo';
import { PayoutsPage } from '@/views/PayoutsPage';

export const metadata = pageMetadata('zh', 'payouts');

export default function Page() {
  return <PayoutsPage lang="zh" />;
}
