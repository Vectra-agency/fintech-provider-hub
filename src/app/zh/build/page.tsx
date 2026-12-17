import { pageMetadata } from '@/lib/seo';
import { BuildPage } from '@/views/BuildPage';

export const metadata = pageMetadata('zh', 'build');

export default function Page() {
  return <BuildPage lang="zh" />;
}
