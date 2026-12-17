import { pageMetadata } from '@/lib/seo';
import { ProjectsPage } from '@/views/ProjectsPage';

export const metadata = pageMetadata('es', 'projects');

export default function Page() {
  return <ProjectsPage lang="es" />;
}
