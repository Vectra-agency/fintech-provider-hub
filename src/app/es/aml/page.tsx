import { pageMetadata } from '@/lib/seo';
import { LegalPage } from '@/views/LegalPage';

export const metadata = pageMetadata('es', 'amlPolicy');

export default function Page() {
  return <LegalPage lang="es" page="amlPolicy" />;
}
