import { pageMetadata } from '@/lib/seo';
import { WalletPage } from '@/views/WalletPage';

export const metadata = pageMetadata('es', 'wallet');

export default function Page() {
  return <WalletPage lang="es" />;
}
