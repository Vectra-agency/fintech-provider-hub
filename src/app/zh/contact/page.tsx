import { pageMetadata } from '@/lib/seo';
import { ContactPage } from '@/views/ContactPage';

export const metadata = pageMetadata('zh', 'contact');

export default function Page() {
  return <ContactPage lang="zh" />;
}
