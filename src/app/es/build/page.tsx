import { pageMetadata } from '@/lib/seo';
import { BuildPage } from '@/views/BuildPage';

export const metadata = pageMetadata('es', 'build');

export default function Page() {
  return <BuildPage lang="es" />;
}
