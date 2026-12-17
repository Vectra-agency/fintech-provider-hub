import { pageMetadata } from '@/lib/seo';
import { QrPage } from '@/views/QrPage';

export const metadata = pageMetadata('es', 'qr');

export default function Page() {
  return <QrPage lang="es" />;
}
