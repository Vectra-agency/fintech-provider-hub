import { pageMetadata } from '@/lib/seo';
import { ContactPage } from '@/views/ContactPage';

export const metadata = pageMetadata('es', 'contact');

export default function Page() {
  return <ContactPage lang="es" />;
}
