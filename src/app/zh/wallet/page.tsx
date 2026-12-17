import { pageMetadata } from '@/lib/seo';
import { WalletPage } from '@/views/WalletPage';

export const metadata = pageMetadata('zh', 'wallet');

export default function Page() {
  return <WalletPage lang="zh" />;
}
