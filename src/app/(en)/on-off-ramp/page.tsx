import { pageMetadata } from '@/lib/seo';
import { RampPage } from '@/views/RampPage';

export const metadata = pageMetadata('en', 'ramp');

export default function Page() {
  return <RampPage lang="en" />;
}
