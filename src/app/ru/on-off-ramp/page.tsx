import { pageMetadata } from '@/lib/seo';
import { RampPage } from '@/views/RampPage';

export const metadata = pageMetadata('ru', 'ramp');

export default function Page() {
  return <RampPage lang="ru" />;
}
